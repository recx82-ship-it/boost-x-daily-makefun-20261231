# New Year Boost for make.fun

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261231-2000.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000)
[![entry rank](https://make.fun/badge/boost-x-daily-20261231-2000/recx82-ship-it/boost-x-daily-makefun-20261231/rank.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000)
[![entry reward](https://make.fun/badge/boost-x-daily-20261231-2000/recx82-ship-it/boost-x-daily-makefun-20261231/reward.svg)](https://make.fun/bounty/boost-x-daily-20261231-2000)

Four quote-posts, one for each recent make.fun post.
They were published from @rexibeh8 on New Year's morning.
Every quoted post was liked first from that account.
Every quote carries this edition's play code in its own words.
POSTS.json is the whole entry list, nothing hidden elsewhere.
The program beside it is deliberately tiny and offline.
It reads the list, sanity-checks each address, then copies it.
A duplicate identifier stops the run with a clear error.
So does a link that is not an X status address.
More than four entries also stops the run.
The copy is written byte for byte, never reformatted.
After writing, the program reads the output back.
It compares the returned bytes against the original file.
A mismatch is reported instead of silently passing.
That keeps the handed-in list exactly as intended.
Only Node's standard library is used, no dependencies.
Run it with Node 22 or newer using `node main.ts`.
MAKEFUN_OUTPUT_DIR chooses the destination folder.
When unset, the destination defaults to /output.
Repeated runs always produce the identical output file.
