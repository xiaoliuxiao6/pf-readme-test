# QTC（quantus）启动命令

[返回首页](../README.zh-CN.md)

把 `YOUR_QTC_ADDRESS` 换成你的 QTC 地址。Windows 把 `rig01` 换成这台电脑的名字。

点开你的矿池：

<details name="pool">
<summary><b>PF 矿池 · 软件抽水 0%</b></summary>

官网：[pearlfortune.org](https://pearlfortune.org/)

**PF 矿池**：`quantus.pearlfortune.org:7000`。

| 结算方式 | 矿池手续费 |
| --- | --- |
| FPPS（默认） | 5% |
| PPLNS | 2% |

每小时支付一次，满 0.1 QTC 支付，最新费率以[矿池网站](https://pearlfortune.org/)为准，切换结算方式请到 [Discord](https://discord.gg/s6Hpcer4rK) 找管理员。QTC 和 PRL 是两个矿池，地址不通用。

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --algorithm quantus \
  --proxy quantus.pearlfortune.org:7000 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

**HiveOS**：导入飞行表

```json
{
  "name": "PF_QTC",
  "isFavorite": false,
  "items": [
    {
      "coin": "QTC",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "quantus.pearlfortune.org:7000",
        "miner": "pearlfortune",
        "template": "%WAL%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz",
        "user_config": "--algorithm quantus"
      },
      "pool_geo": []
    }
  ]
}
```

**Windows**：解压 [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip)，在解压出的文件夹里打开命令行

```bat
miner.exe --algorithm quantus --proxy quantus.pearlfortune.org:7000 --address YOUR_QTC_ADDRESS --worker rig01
```

**Docker**：先装好 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --algorithm quantus \
  --proxy quantus.pearlfortune.org:7000 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

</details>
