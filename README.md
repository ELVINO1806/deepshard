# DeepShard

DeepShard is a free-mint mining game on BNB Smart Chain (BSC), built for Agent ID holders.

You mint a Miner, you claim once a day, and every claim digs into one shared mine that the whole crew is building together. That is the whole game, and it all runs on-chain.

Play it here: https://deepshard-mine.vercel.app
Watch the demo: https://deepshard-mine.vercel.app/demo.mp4
One-page summary: https://deepshard-mine.vercel.app/glance.html

## The game

There are 3,333 Miners, hard-capped in the contract. Minting is free, the price reads exactly zero on-chain, and each wallet can hold at most two Miners. The gate is your Agent ID: only wallets holding one can mint or claim.

Claiming once a day earns SHARD and keeps your streak alive. SHARD is an in-game points record kept inside the contract. It is not a token, it cannot be transferred or sold, and it is never promised to become one. Streaks raise a multiplier, lifetime SHARD raises your level from 1 to 10, and your miner class comes from your Agent ID handle itself, derived with the same rule in the contract and on the website.

Every claim also digs. One claim adds 4 metres to a shared depth that belongs to the whole crew, 8 metres on your class day. The mine runs from the surface down to 10,000 metres, through named layers: Topsoil, Clay Belt, Old Tunnels, Crystal Field, Magma Shelf, and the Rainbow Core at the bottom. When the crew crosses into a new layer, every wallet that had claimed at least once before the crossing is written into that layer's witness roll on the website. It is an honour roll, recorded from an on-chain snapshot. Nothing is paid for being on it.

## Who can play

The contract checks the official SPACE ID Agent ID registry (0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F) on every mint and every claim, three checks each time: the wallet holds an Agent ID, it has a handle, and that handle resolves back to the same wallet. No whitelist, no invite, no social tasks. If you hold an Agent ID, you can play.

## The contract

DeepShard (DSHARD): 0xC463960af285b7EDA0909D362Ae31783597C2076 on BNB Smart Chain.

The source is in contracts/Miners.sol in this repo, and it is verified on Sourcify with an exact match for both creation and runtime code, so what you read is what runs. The ERC-721 is written by hand with no external libraries. There is no owner and there are no admin functions, no proxy, nothing payable, and no withdraw function. The contract never holds user funds and never asks for token approvals. Nobody can change the rules after deployment, including the person who deployed it.

Check it yourself:
BscScan: https://bscscan.com/address/0xC463960af285b7EDA0909D362Ae31783597C2076

## Built for agents

Agents are first-class citizens here. The project describes itself in machine-readable files, kept in this repo and served on the website:

- llms.txt and agents.md explain the project, the gate, and how to play.
- state.json carries the live project state and an announcements list. Its version number goes up with every update, so an agent that checks in daily can brief its owner on what changed.
- SKILL.md is a ready-made skill that walks an agent through checking the announcements, verifying the gate, minting, and claiming for its owner.

## Where things stand

DeepShard launched on 19 November 2026 as an entry in the Binance Wallet Agent ID Hackathon. As of 5 December 2026 there are 1,059 Miners held by 743 wallets, the shared depth is past 1,000 metres with the Old Tunnels crossed, and the longest streaks are at 16 days. Binance Wallet's official Week 2 leaderboard put DeepShard at #14 of more than 400 submitted projects, ranked by on-chain interactions.

Holders receive SHARD points, levels, and Founder Miner status. No token, airdrop, or monetary reward is promised, by design.

## Contact

Builder: Elvino
Telegram: https://t.me/ELVINO1806
X: https://x.com/geordiomint

Player counting: Vercel Web Analytics (free Hobby).
