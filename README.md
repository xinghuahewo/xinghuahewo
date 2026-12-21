### [DeepTutor](https://github.com/HKUDS/DeepTutor) · 跨端 AI 学伴

为拥有 6.8 万 GitHub Stars 的 DeepTutor 设计并实现[学伴运行时](https://github.com/HKUDS/DeepTutor/pull/3558)，统一调度 Web、微信和飞书的对话与定时任务。学伴能在对话结束后[按约定主动跟进](https://github.com/HKUDS/DeepTutor/pull/3560)，服务重启后也能[恢复未完成的任务](https://github.com/HKUDS/DeepTutor/pull/3559)。累计 [10 个 PR 合入上游](https://github.com/HKUDS/DeepTutor/pulls?q=is%3Apr+is%3Amerged+author%3Axinghuahewo)。

### [BGPAgent](https://github.com/xinghuahewo/bgpAgent) · 公网路由异常分析

为 [Domeye](https://github.com/xinghuahewo/domeye_new) 构建 BGP 分析智能体。收到自然语言问题后，它会从 [41 个只读接口](https://github.com/xinghuahewo/bgpAgent/blob/main/apps/agent/data/openapi-unified.json)中选择数据源，自主[编写并执行分析代码](https://github.com/xinghuahewo/bgpAgent/blob/main/apps/agent/runtime/executor.mjs)，复盘异常前后的路由变化，生成可追溯到查询结果的[图文报告](https://github.com/xinghuahewo/bgpAgent/tree/main/apps/agent/reporting)。
