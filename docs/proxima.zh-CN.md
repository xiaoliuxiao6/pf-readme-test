# PROX（proxima）启动命令

[返回首页](../README.zh-CN.md)

把 `0xYOUR_ACCOUNT_ID` 换成你的账户 ID（64 位十六进制）。Windows 把 `rig01` 换成这台电脑的名字。挖 PROX 时不能带超频参数。

点开你的矿池：

<details name="pool">
<summary><b>innovlab · 软件抽水 1%</b></summary>

官网：[innovlab.cc](https://innovlab.cc/)

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --algorithm proxima \
  --proxy fast-hk1.innovlab.cc:19701 \
  --proxy fast-hk2.innovlab.cc:19701 \
  --proxy hk.innovlab.cc:19701 \
  --address 0xYOUR_ACCOUNT_ID \
  --worker "$(hostname)"
```

**HiveOS**：导入飞行表

```json
{
  "name": "innovlab_PROX",
  "isFavorite": false,
  "items": [
    {
      "coin": "PROX",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "fast-hk1.innovlab.cc:19701",
        "miner": "pearlfortune",
        "template": "%WAL%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz",
        "user_config": "--algorithm proxima"
      },
      "pool_geo": []
    }
  ]
}
```

**Windows**：解压 [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip)，在解压出的文件夹里打开命令行

```bat
miner.exe --algorithm proxima --proxy fast-hk1.innovlab.cc:19701 --proxy fast-hk2.innovlab.cc:19701 --proxy hk.innovlab.cc:19701 --address 0xYOUR_ACCOUNT_ID --worker rig01
```

**Docker**：先装好 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --algorithm proxima \
  --proxy fast-hk1.innovlab.cc:19701 \
  --proxy fast-hk2.innovlab.cc:19701 \
  --proxy hk.innovlab.cc:19701 \
  --address 0xYOUR_ACCOUNT_ID \
  --worker "$(hostname)"
```

</details>
