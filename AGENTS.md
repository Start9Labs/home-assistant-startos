# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **In `.storage/http`, model only the proxy keys, default none, append to `trusted_proxies`, and leave a store with no `stable` alone.** Home Assistant owns that store: a default would hide an absent key, and an unmigrated store has to reach Home Assistant's own migration untouched.
- **Don't reduce the install bootstrap's wait to a fixed sleep or to one file.** `scenes.yaml` and `.storage/http` together are the only sign that both the default config and the settings store exist.
