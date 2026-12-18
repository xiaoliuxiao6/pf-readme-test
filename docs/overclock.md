# GPU overclocking

[English](./overclock.md) | [简体中文](./overclock.zh-CN.md)　·　[Home](../README.md)

**Linux with root access only.** Overclocking is unavailable on Windows and for PROX. On HiveOS, use its built-in overclock settings to avoid applying conflicting values.

| Option | What it does |
| --- | --- |
| `--gpu-cclock MHz` | Lock the core clock |
| `--gpu-mclock MHz` | Lock the memory clock |
| `--gpu-coffset MHz` | Core clock offset. Negative values are allowed |
| `--gpu-moffset MHz` | Memory clock offset. Negative values are allowed |
| `--gpu-plimit W` | Power limit |
| `--gpu-fan %` | Fixed fan speed, 0 to 100. `0` stops the fans |
| `--gpu-reset-oc` | Reset the GPU to its defaults before your settings are applied |
| `--gpu-disable-oc` | Ignore all overclocking options |
| `--power-save 0-3` | Lower the power draw. See [Power saving](./power-save.md) |

## Examples

Append one set of options to your command. These values illustrate the syntax. Adjust them for your GPUs.

**All GPUs** · Set a 250 W limit, lock the core at 2900 MHz and apply a +600 MHz offset.

```sh
--gpu-plimit 250 --gpu-cclock 2900 --gpu-coffset 600
```

**Per GPU** · Separate values with commas in GPU order. The `*` skips the first card. The next two use 2540 and 1800 MHz.

```sh
--gpu-cclock '*,2540,1800'
```

## Related guides

[Power saving](./power-save.md) · [Advanced options](./options.md)
