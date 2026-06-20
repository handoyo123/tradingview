--
-- PostgreSQL database dump
--

\restrict AKe14ByNEuscUfHd1uOWpTjeCfTC6UhaONskA7xozThNo6aRVM9ig7QFgkN4nV7

-- Dumped from database version 18.4 (Ubuntu 18.4-0ubuntu0.26.04.1)
-- Dumped by pg_dump version 18.4 (Ubuntu 18.4-0ubuntu0.26.04.1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: chat_rooms; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.chat_rooms (id, name, description, tier_required, created_at) FROM stdin;
3	Education	Trading education & tips	FREE	2026-06-20 00:37:01.585
2	XAUUSD Signals	Gold trading signals	PRO	2026-06-20 00:37:01.585
4	VIP Lounge	Premium trading room	VIP	2026-06-20 00:37:01.585
1	General	General discussion	FREE	2026-06-20 00:37:01.585
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.users (id, email, name, password_hash, role, virtual_balance, subscription, created_at, updated_at) FROM stdin;
2	budi@demo.com	Budi Trader	$2a$12$6j6ZSzVEAGzb.jKlcLLmSuaBkdaBTVbcvTeHfC3tcuSJAofpnorUe	USER	13699.71056568963	PRO	2026-06-20 00:37:02.448	2026-06-20 00:37:02.448
3	siti@demo.com	Siti Gold	$2a$12$bo5roXanT5fYIMt3T5xr0OH376nS03PrJQpUQF5ysUnl5m0AUo5R2	USER	11771.22710329228	VIP	2026-06-20 00:37:02.848	2026-06-20 00:37:02.848
4	andi@demo.com	Andi Scalper	$2a$12$E4C/A6H7pKCh60J6Z5vjyOyFqsak2Dw/oRp5SSHnVtUjrsKKza5Im	USER	14335.34514765088	FREE	2026-06-20 00:37:03.254	2026-06-20 00:37:03.254
1	admin@scalppro.com	Admin	$2a$12$EN.UamTXdwVIO64oLLrRs.91gtSo07VYaq7fHjFB4S/hB84NR.RmO	ADMIN	103099	VIP	2026-06-20 00:37:02.066	2026-06-20 03:28:19.18
\.


--
-- Data for Name: leaderboard; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.leaderboard (id, user_id, total_trades, wins, losses, total_profit, winrate, streak, updated_at) FROM stdin;
2	2	2	26	1	532.8900694040531	57.87910385898744	4	2026-06-20 00:37:02.46
3	3	10	2	5	665.7648179064171	85.05035204412702	0	2026-06-20 00:37:02.854
4	4	5	5	7	-270.8313227871714	86.57163294647694	1	2026-06-20 00:37:03.267
1	1	3	0	3	0	0	0	2026-06-20 02:03:47.616
\.


--
-- Data for Name: messages; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.messages (id, room_id, user_id, content, created_at) FROM stdin;
\.


--
-- Data for Name: positions; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.positions (id, user_id, symbol, direction, entry_price, current_price, lot_size, profit, status, opened_at, closed_at) FROM stdin;
1	1	XAUUSD	BUY	2345.67	2345.67	0.01	0	CLOSED	2026-06-20 01:24:33.771	2026-06-20 01:24:42.443
2	1	XAUUSD	BUY	2345.67	2345.67	0.01	0	CLOSED	2026-06-20 01:28:44.274	2026-06-20 01:28:47.185
3	1	XAUUSD	BUY	2345.67	2345.67	0.01	0	CLOSED	2026-06-20 01:50:02.744	2026-06-20 02:03:47.586
\.


--
-- Data for Name: subscriptions; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.subscriptions (id, user_id, tier, status, start_date, end_date, payment_id, created_at) FROM stdin;
\.


--
-- Data for Name: topups; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.topups (id, user_id, amount, payment_method, status, transaction_id, created_at, completed_at) FROM stdin;
4	1	1000	BCA	COMPLETED	TX-070F691F	2026-06-20 03:28:19.166	2026-06-20 03:28:19.164
\.


--
-- Data for Name: trades; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.trades (id, user_id, position_id, direction, price, lot_size, "timestamp") FROM stdin;
1	1	1	BUY	2345.67	0.01	2026-06-20 01:24:33.79
2	1	1	SELL	2345.67	0.01	2026-06-20 01:24:42.447
3	1	2	BUY	2345.67	0.01	2026-06-20 01:28:44.288
4	1	2	SELL	2345.67	0.01	2026-06-20 01:28:47.19
5	1	3	BUY	2345.67	0.01	2026-06-20 01:50:02.762
6	1	3	SELL	2345.67	0.01	2026-06-20 02:03:47.59
\.


--
-- Name: chat_rooms_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.chat_rooms_id_seq', 1, false);


--
-- Name: leaderboard_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.leaderboard_id_seq', 4, true);


--
-- Name: messages_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.messages_id_seq', 1, false);


--
-- Name: positions_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.positions_id_seq', 3, true);


--
-- Name: subscriptions_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.subscriptions_id_seq', 1, false);


--
-- Name: topups_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.topups_id_seq', 4, true);


--
-- Name: trades_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.trades_id_seq', 6, true);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.users_id_seq', 4, true);


--
-- PostgreSQL database dump complete
--

\unrestrict AKe14ByNEuscUfHd1uOWpTjeCfTC6UhaONskA7xozThNo6aRVM9ig7QFgkN4nV7

