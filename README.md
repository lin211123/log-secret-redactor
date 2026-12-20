# Fastest Log Secret Redactor: Mask PII & Keys

![Competition](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)
![Rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/lin211123/log-secret-redactor/rank.svg)
![Reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/lin211123/log-secret-redactor/reward.svg)

Entry for the [Fastest Log Secret Redactor: Mask PII & Keys](https://make.fun/c/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f) bounty on make.fun.

## What it does

`main.ts` scrubs a raw log stream from `/input` to `/output`, replacing API tokens with `[KEY]`, email addresses with `[EMAIL]`, and 16-digit card sequences with `[CARD]`, in that exact order, one global regex pass each.
