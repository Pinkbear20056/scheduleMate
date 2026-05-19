## req.user.id vs req.params.id 
- req.user.id   → 로그인한 "나"의 유저 id (authMiddleware가 토큰에서 꺼내줌)
- req.params.id → URL의 /:id 부분 (시간표 id)

GET /schedule/abc123  → req.params.id = "abc123" (시간표 id)
언제 뭘 쓰냐면

내가 누군지 알아야 할 때 → req.user.id
어떤 시간표인지 알아야 할 때 → req.params.id