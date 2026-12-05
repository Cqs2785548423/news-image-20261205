[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/Cqs2785548423/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/Cqs2785548423/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

# One page of news: Saturday, 5 December 2026

This repository holds a single-image newspaper front page summing up the
world news of **Saturday, 5 December 2026**. It is an entry for make.fun's
bounty ["Sum up 5 December's world news in one image"](https://make.fun/bounty/news-image-20261205)
($100 in USDC, shared by the top 50 entries).

## The stories on the page

Headline first, then six more, then a short round-up strip:

1. **F-16 down near the Strait of Hormuz — pilot rescued.** A U.S. fighter
   went down on Friday; a drone boat picked the pilot up off Oman.
2. **26 killed in a truck fire in a Fujian tunnel** in China.
3. **30 hostages taken at the Reko Diq mine** in Pakistan, among them at
   least two Australians.
4. **Russian missile hits a Kyiv shopping centre** — at least four dead,
   12 wounded.
5. **A tanker is hit by a projectile off Fujairah, UAE**; the fire was
   put out.
6. **Trump names Mike Waltz press secretary**; **John Bolton gets six
   months** over classified documents.
7. Round-up: **Bitcoin down 13.8% to $41,399**, the **OECD projects 3.2%
   global growth for 2026**, and **Christine Lagarde is elected to chair
   the World Economic Forum**.

Every item comes from the 5 December 2026 news cycle and was checked
against more than one wire report before it went on the page.

## Running the entry

`main.ts` is a small Node 22 program with no dependencies and no network
access. It reads the `entry.png` in this repository, confirms it is a real
PNG within the limits (at most 1 MiB, at most 1024×1024), and copies it
byte for byte to `/output/entry.png`. Run it twice and the output is
identical both times.

The front page itself was drawn by a short Python/PIL script (DejaVu
fonts): a masthead with the date, a lead story with a deck, six story
cells in two columns, a dark "Also in the news" strip and a footer line.

## Referral

New to make.fun? Join with referral code **k62nymp0**: https://make.fun/r/k62nymp0

## License

MIT — see `LICENSE`.
