# Boosting make.fun's newest posts on X

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261217-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261217-2000/duanfayutui-pixel/makefun-boost-x-20261217-2000/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261217-2000/duanfayutui-pixel/makefun-boost-x-20261217-2000/reward.svg)

This repository is an entry in the
[make.fun bounty for boosting its newest posts on X](https://make.fun/bounty/boost-x-daily-20261217-2000).
make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win. Its
account on X is [@makefunai](https://x.com/makefunai).

The entry itself is four posts on X, each one quoting a different recent
post from @makefunai, all from the same public account. `POSTS.json` at the
repository root lists their addresses:

- https://x.com/Tayl5uh/status/2133722899064451556
- https://x.com/Tayl5uh/status/2133723129231155473
- https://x.com/Tayl5uh/status/2133723590646460659
- https://x.com/Tayl5uh/status/2133723922856288687

Each quoted @makefunai post was also liked from the same account, as the
bounty asks. The score comes from the posts' own counts on X: each repost
and each quote counts 2 points and each like 1 point, added up over the
four posts.

## Running it

The program only hands the list in. `main.ts` copies `POSTS.json` into the
output directory unchanged and exits with code 0, using nothing but the
Node.js standard library (Node 22.18 or later):

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

After that, `out/POSTS.json` is byte for byte this directory's `POSTS.json`.

## License

MIT. See `LICENSE`.
