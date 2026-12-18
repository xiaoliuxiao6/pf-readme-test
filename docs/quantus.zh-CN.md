# Quantus (QTC)

[English](./quantus.md) | [简体中文](./quantus.zh-CN.md)　·　[返回首页](../README.zh-CN.md)

`quantus`　·　v2.4.7　·　[命令生成器](https://xiaoliuxiao6.github.io/pf-readme-test/)

## PF Pool

软件抽水 **0%**　·　[矿池官网](https://pearlfortune.org/)　·　[手续费与结算](./pool.zh-CN.md#矿池手续费qtc)

将 `YOUR_QTC_ADDRESS` 换成你的 QTC 收款地址。请勿使用 PRL 地址。

<details>
<summary><b>Linux</b></summary>

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --algorithm quantus \
  --proxy quantus.pearlfortune.org:7000 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

</details>

<details>
<summary><b>Windows</b></summary>

解压 [Windows 安装包](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip)，在解压目录打开命令提示符。把 `rig01` 换成矿机名。

```bat
miner.exe --algorithm quantus --proxy quantus.pearlfortune.org:7000 --address YOUR_QTC_ADDRESS --worker rig01
```

</details>

<details>
<summary><b>HiveOS</b></summary>

导入飞行表，选择 QTC 钱包并应用到矿机。保留 `%WAL%` 占位符。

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

</details>

<details>
<summary><b>Docker</b></summary>

先安装 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)。

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --algorithm quantus \
  --proxy quantus.pearlfortune.org:7000 \
  --address YOUR_QTC_ADDRESS \
  --worker "$(hostname)"
```

</details>

日志中出现 `accepted=true` 表示矿池已接收份额。 [安装与排错](./start.zh-CN.md)
