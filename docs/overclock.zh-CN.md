# 显卡超频

[English](./overclock.md) | [简体中文](./overclock.zh-CN.md)　·　[返回首页](../README.zh-CN.md)

**仅限 Linux，需要 root 权限。** Windows 和 PROX 不支持超频。HiveOS 请使用系统超频设置，避免两处同时设置。

| 参数 | 作用 |
| --- | --- |
| `--gpu-plimit W` | 功耗上限 |
| `--gpu-cclock MHz` | 锁核心频率 |
| `--gpu-coffset MHz` | 核心频率偏移，可以是负数 |
| `--gpu-mclock MHz` | 锁显存频率 |
| `--gpu-moffset MHz` | 显存频率偏移，可以是负数 |
| `--gpu-fan %` | 固定风扇转速，0 到 100。**`0` 会让风扇停转** |
| `--power-save 0-3` | 省电档位，只用于 PRL，详见[省电模式](./power-save.zh-CN.md) |
| `--gpu-reset-oc` | 应用你的设置前，先恢复显卡默认值 |
| `--gpu-disable-oc` | 忽略所有超频参数 |

## 使用示例

将以下一组参数追加到启动命令末尾。数值仅演示写法，请按显卡型号调整。

**所有显卡**　功耗上限 250 W，核心锁定 2900 MHz，偏移 +600 MHz。

```sh
--gpu-plimit 250 --gpu-cclock 2900 --gpu-coffset 600
```

**按卡设置**　按显卡顺序用逗号分隔，`*` 表示不改。以下示例跳过第 1 张卡，第 2、3 张分别锁定 2540 和 1800 MHz。

```sh
--gpu-cclock '*,2540,1800'
```

## 相关文档

[省电模式](./power-save.zh-CN.md) · [高级参数](./options.zh-CN.md)
