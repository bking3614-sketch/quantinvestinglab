import app
from bigkinds_signal import refresh_bundled_cache

if __name__ == "__main__":
    print("최신 주가 데이터 업데이트 시작...")
    app._load_or_fetch_data(force_download=True)
    print("주가 데이터 업데이트 완료!")

    print("빅카인즈 '이번엔 다르다' 경제 뉴스 건수 업데이트 시작...")
    try:
        bk = refresh_bundled_cache()
        print(f"빅카인즈 업데이트 완료: {bk['start_date']} ~ {bk['end_date']} / {bk['count']}건 (met={bk['met']})")
    except Exception as e:
        print(f"[경고] 빅카인즈 업데이트 실패 (주가 캐시는 정상 저장됨): {e}")
