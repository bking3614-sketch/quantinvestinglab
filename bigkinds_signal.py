#!/usr/bin/env python3
"""
빅카인즈(BIGKinds) '이번엔 다르다' 경제 섹션 뉴스 건수 스크래퍼 & 매도 체크리스트 신호 모듈

Vercel 등 서버리스 환경 대응 구조:
1. GitHub Actions(update.yml -> update_data.py)가 매일 빅카인즈(Playwright)를 실행해
   프로젝트 루트의 `bigkinds_cache.json`을 갱신하고 저장소에 푸시(Vercel 자동 재배포).
2. Vercel 서버리스 런타임에서는 번들된 `bigkinds_cache.json` 또는 `/tmp/bigkinds_signal.json`을
   즉시 읽어 초록불(8건 이상) / 빨간불(그 외)을 반환.
3. 선택적으로 `PLAYWRIGHT_WS_ENDPOINT` 또는 `BROWSERLESS_WS_ENDPOINT` 환경변수가 설정된 경우
   서버리스에서도 원격 브라우저(CDP/WS)로 실시간 스크래핑 수행.
4. 로컬 환경에서는 Playwright + Chromium으로 실시간 스크래핑 후 캐시 갱신.
"""

from __future__ import annotations

import json
import os
import re
import time
from datetime import datetime, timedelta
from pathlib import Path
from typing import Any
from zoneinfo import ZoneInfo

BIGKINDS_URL = "https://www.bigkinds.or.kr/v2/news/index.do"
KST = ZoneInfo("Asia/Seoul")
DEFAULT_KEYWORD = "이번엔 다르다"
DEFAULT_CATEGORY = "경제"
DEFAULT_DAYS = 7
SELL_THRESHOLD = 8
CACHE_TTL_SECONDS = 6 * 3600  # 6시간 캐시

_MEM_CACHE: dict[str, Any] = {
    "ts": 0.0,
    "data": None,
}


def _get_bundled_cache_path() -> Path:
    return Path(__file__).resolve().parent / "bigkinds_cache.json"


def _get_runtime_cache_path() -> Path:
    # Vercel 서버리스에서는 프로젝트 루트가 읽기 전용이므로 /tmp 사용
    if os.environ.get("VERCEL") or os.environ.get("AWS_LAMBDA_FUNCTION_NAME"):
        return Path("/tmp/bigkinds_signal.json")
    candidate = Path(__file__).resolve().parent / ".quant_cache" / "bigkinds_signal.json"
    try:
        candidate.parent.mkdir(parents=True, exist_ok=True)
        return candidate
    except OSError:
        return Path("/tmp/bigkinds_signal.json")


def parse_category_count(text: str, category: str = DEFAULT_CATEGORY) -> int | None:
    """통합분류 영역 텍스트에서 '경제(24)' 또는 '경제 (1,234)' 형태의 건수를 추출합니다."""
    if not text:
        return None
    pattern = re.compile(rf"{re.escape(category)}\s*\(\s*([\d,]+)\s*\)")
    match = pattern.search(text)
    if match:
        return int(match.group(1).replace(",", ""))
    return None


def evaluate_sell_signal(count: int | None, threshold: int = SELL_THRESHOLD) -> bool:
    """8건 이상이면 True(초록불/ON), 그 외는 전부 False(빨간불/OFF)를 반환합니다."""
    return bool(count is not None and count >= threshold)


def scrape_bigkinds_economy_count(
    keyword: str = DEFAULT_KEYWORD,
    category: str = DEFAULT_CATEGORY,
    days: int = DEFAULT_DAYS,
    headless: bool = True,
) -> dict[str, Any]:
    """Playwright(로컬 Chromium 또는 원격 WS/CDP 엔드포인트)로 빅카인즈 기사 건수를 스크래핑합니다."""
    from playwright.sync_api import TimeoutError as PlaywrightTimeoutError, sync_playwright

    today = datetime.now(KST).date()
    start_date = (today - timedelta(days=days)).strftime("%Y-%m-%d")
    end_date = today.strftime("%Y-%m-%d")
    remote_ws = (
        os.environ.get("PLAYWRIGHT_WS_ENDPOINT")
        or os.environ.get("BROWSERLESS_WS_ENDPOINT")
        or ""
    ).strip()

    with sync_playwright() as p:
        if remote_ws:
            if "ws://" in remote_ws or "wss://" in remote_ws:
                try:
                    browser = p.chromium.connect_over_cdp(remote_ws)
                except Exception:
                    browser = p.chromium.connect(remote_ws)
            else:
                browser = p.chromium.connect_over_cdp(remote_ws)
        else:
            browser = p.chromium.launch(headless=headless)

        context = browser.new_context(locale="ko-KR", timezone_id="Asia/Seoul")
        page = context.new_page()

        try:
            page.goto(BIGKINDS_URL, wait_until="networkidle", timeout=30000)

            # 1. '상세검색' 버튼 클릭
            detail_btn = page.get_by_role("button", name=re.compile("상세검색"))
            if detail_btn.count() == 0:
                detail_btn = page.get_by_text("상세검색", exact=False)
            if detail_btn.count() > 0 and detail_btn.first.is_visible():
                detail_btn.first.click()
                page.wait_for_timeout(500)

            # 2. 기간 설정 (최근 일주일: start_date ~ end_date)
            begin_input = page.locator("#search-begin-date")
            end_input = page.locator("#search-end-date")
            if begin_input.count() > 0 and end_input.count() > 0:
                begin_input.evaluate(
                    "(el, val) => { el.removeAttribute('readonly'); el.value = val; el.dispatchEvent(new Event('change')); }",
                    start_date,
                )
                end_input.evaluate(
                    "(el, val) => { el.removeAttribute('readonly'); el.value = val; el.dispatchEvent(new Event('change')); }",
                    end_date,
                )
            else:
                date_inputs = page.locator("input[type='text'][name*='Date'], input.date-picker")
                if date_inputs.count() >= 2:
                    date_inputs.nth(0).fill(start_date)
                    date_inputs.nth(1).fill(end_date)

            # 3. 검색어 입력 ("이번엔 다르다" 정확 문장 검색)
            exact_query = f'"{keyword}"'
            search_input = page.locator("#total-search-key")
            if search_input.count() == 0:
                search_input = page.locator("input[type='search'], input[placeholder*='검색어']").first
            search_input.fill(exact_query)

            # 4. 검색 실행
            search_btn = page.locator("#news-search-btn, button.news-search-btn")
            if search_btn.count() > 0:
                search_btn.first.click()
            else:
                search_input.press("Enter")

            # 검색 결과 및 통합분류 사이드바 로딩 대기
            page.wait_for_load_state("networkidle", timeout=30000)
            try:
                page.get_by_text("통합분류", exact=False).first.wait_for(timeout=10000)
            except PlaywrightTimeoutError:
                pass
            page.wait_for_timeout(1500)

            # 5. 통합분류 > 경제 건수 파싱
            count: int | None = None
            for selector in ("#collapse-step-2", ".filter-wrap", ".srch-filter", "aside", "body"):
                loc = page.locator(selector)
                if loc.count() > 0:
                    parsed = parse_category_count(loc.first.inner_text(), category=category)
                    if parsed is not None:
                        count = parsed
                        break

            if count is None:
                count = 0

            return {
                "checked_at": datetime.now(KST).strftime("%Y-%m-%d %H:%M:%S"),
                "start_date": start_date,
                "end_date": end_date,
                "keyword": keyword,
                "category": category,
                "count": count,
                "met": evaluate_sell_signal(count),
                "source": "remote_browser" if remote_ws else "local_playwright",
                "error": None,
            }
        finally:
            browser.close()


def _read_json_cache(path: Path) -> dict[str, Any] | None:
    if not path.exists():
        return None
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        if isinstance(data, dict) and data.get("count") is not None:
            data["met"] = evaluate_sell_signal(data.get("count"))
            return data
    except Exception:
        pass
    return None


def refresh_bundled_cache() -> dict[str, Any]:
    """GitHub Actions / 로컬 배치에서 실행하여 프로젝트 루트의 bigkinds_cache.json을 갱신합니다."""
    result = scrape_bigkinds_economy_count()
    result["_ts"] = time.time()
    result["source"] = "github_actions_cache"
    _get_bundled_cache_path().write_text(
        json.dumps(result, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    return result


def get_bigkinds_sell_signal(force_refresh: bool = False) -> dict[str, Any]:
    """
    대시보드 매도 체크리스트용 조회 함수 (서버리스 및 로컬 모두 지원).
    - 메모리/런타임 캐시(6시간) -> 번들 캐시(bigkinds_cache.json) -> Playwright/원격 브라우저 순으로 조회
    - 서버리스에서 브라우저 실행이 불가할 경우 번들 캐시를 반환하고, 캐시도 없으면 빨간불(met=False) 반환
    """
    now = time.time()
    if not force_refresh and _MEM_CACHE["data"] is not None:
        if (now - _MEM_CACHE["ts"]) < CACHE_TTL_SECONDS:
            return _MEM_CACHE["data"]

    runtime_path = _get_runtime_cache_path()
    if not force_refresh:
        rt_data = _read_json_cache(runtime_path)
        if rt_data is not None and (now - float(rt_data.get("_ts", 0))) < CACHE_TTL_SECONDS:
            _MEM_CACHE["ts"] = float(rt_data.get("_ts", now))
            _MEM_CACHE["data"] = rt_data
            return rt_data

    bundled_data = _read_json_cache(_get_bundled_cache_path())
    is_serverless = bool(os.environ.get("VERCEL") or os.environ.get("AWS_LAMBDA_FUNCTION_NAME"))
    has_remote_ws = bool(
        (os.environ.get("PLAYWRIGHT_WS_ENDPOINT") or os.environ.get("BROWSERLESS_WS_ENDPOINT") or "").strip()
    )

    # Vercel 등 서버리스 환경에서 원격 브라우저 설정이 없다면 번들된 최신 캐시를 즉시 반환
    if is_serverless and not has_remote_ws and bundled_data is not None:
        _MEM_CACHE["ts"] = now
        _MEM_CACHE["data"] = bundled_data
        return bundled_data

    # 로컬 또는 원격 브라우저가 설정된 서버리스 환경에서는 직접 스크래핑 시도
    today = datetime.now(KST).date()
    start_date = (today - timedelta(days=DEFAULT_DAYS)).strftime("%Y-%m-%d")
    end_date = today.strftime("%Y-%m-%d")

    try:
        result = scrape_bigkinds_economy_count()
        result["_ts"] = now
        _MEM_CACHE["ts"] = now
        _MEM_CACHE["data"] = result
        try:
            runtime_path.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
        except Exception:
            pass
        return result
    except Exception as exc:
        # 스크래핑 불가 시에도 번들 캐시가 있으면 활용
        if bundled_data is not None:
            _MEM_CACHE["ts"] = now
            _MEM_CACHE["data"] = bundled_data
            return bundled_data
        return {
            "checked_at": datetime.now(KST).strftime("%Y-%m-%d %H:%M:%S"),
            "start_date": start_date,
            "end_date": end_date,
            "keyword": DEFAULT_KEYWORD,
            "category": DEFAULT_CATEGORY,
            "count": None,
            "met": False,
            "error": str(exc),
        }


if __name__ == "__main__":
    res = refresh_bundled_cache()
    light = "초록불 (ON)" if res["met"] else "빨간불 (OFF)"
    print(
        f"[{res['checked_at']}] {res['start_date']} ~ {res['end_date']} | "
        f"'{res['keyword']}' ({res['category']}): {res['count']}건 -> {light}"
    )
