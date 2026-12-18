<p align="center"><img src="../assets/pearl.svg" width="100%" alt="PF Miner · PRL 启动命令 · pearlhash"></p>

[← 返回首页](../README.zh-CN.md)　 · 　[生成启动命令](https://xiaoliuxiao6.github.io/pf-readme-test/)　 · 　[显卡算力](./hashrate.zh-CN.md)

## 选择矿池

展开矿池，选择系统，复制对应的启动命令。

<details name="pool">
<summary><b>PF 矿池</b>　 · 　软件抽水 0%　 · 　PRL 地址</summary>

将 `YOUR_PRL_ADDRESS` 换成你的 PRL 收款地址。HiveOS 飞行表保留 `%WAL%`。

**矿池手续费**　PPS（默认）4% · PPLNS 2% · 满 1 PRL 支付。

PF 矿池连不上时，软件会自动换到备用线路和 Kryptex（软件抽水 1%），恢复后切回。

<details>
<summary><b>节点地址、最新费率与结算方式切换</b></summary>

全球 `global.pearlfortune.org:443`，日本 `jp.pearlfortune.org:443`。

最新费率以[矿池网站](https://pearlfortune.org/pearl/)为准，切换结算方式请到 [Discord](https://discord.gg/s6Hpcer4rK) 找管理员。

</details>

<details>
<summary><b>Linux · 下载并启动</b></summary>

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy global.pearlfortune.org:443 \
  --proxy jp.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

<details>
<summary><b>Windows · 启动命令</b></summary>

将 `rig01` 换成这台电脑的名字。解压 [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip)，在解压出的文件夹里打开命令行

```bat
miner.exe --proxy global.pearlfortune.org:443 --proxy jp.pearlfortune.org:443 --address YOUR_PRL_ADDRESS --worker rig01
```

</details>

<details>
<summary><b>HiveOS · 导入飞行表</b></summary>

```json
{
  "name": "PF_Pearl",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "global.pearlfortune.org:443",
        "miner": "pearlfortune",
        "template": "%WAL%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz",
        "user_config": ""
      },
      "pool_geo": []
    }
  ]
}
```

</details>

<details>
<summary><b>Docker · 启动容器</b></summary>

先装好 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy global.pearlfortune.org:443 \
  --proxy jp.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

[pearlfortune.org](https://pearlfortune.org/)

</details>

---

<details name="pool">
<summary><b>F2Pool</b>　 · 　软件抽水 1%　 · 　账号名</summary>

> **填写 F2Pool 账号名**，将 `YOUR_F2POOL_ACCOUNT` 换成账号名，勿填钱包地址。

<details>
<summary><b>Linux · 下载并启动</b></summary>

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy stratum+tcp://pearl.f2pool.com:5500 \
  --address YOUR_F2POOL_ACCOUNT \
  --worker "$(hostname)"
```

</details>

<details>
<summary><b>Windows · 启动命令</b></summary>

将 `rig01` 换成这台电脑的名字。解压 [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip)，在解压出的文件夹里打开命令行

```bat
miner.exe --proxy stratum+tcp://pearl.f2pool.com:5500 --address YOUR_F2POOL_ACCOUNT --worker rig01
```

</details>

<details>
<summary><b>HiveOS · 导入飞行表</b></summary>

```json
{
  "name": "F2Pool_Pearl",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+tcp://pearl.f2pool.com:5500",
        "miner": "pearlfortune",
        "template": "YOUR_F2POOL_ACCOUNT.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz",
        "user_config": ""
      },
      "pool_geo": []
    }
  ]
}
```

</details>

<details>
<summary><b>Docker · 启动容器</b></summary>

先装好 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy stratum+tcp://pearl.f2pool.com:5500 \
  --address YOUR_F2POOL_ACCOUNT \
  --worker "$(hostname)"
```

</details>

[f2pool.com](https://www.f2pool.com/)

</details>

---

<details name="pool">
<summary><b>Kryptex</b>　 · 　软件抽水 1%　 · 　PRL 地址</summary>

将 `YOUR_PRL_ADDRESS` 换成你的 PRL 收款地址。HiveOS 飞行表保留 `%WAL%`。

<details>
<summary><b>Linux · 下载并启动</b></summary>

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy stratum+ssl://prl.kryptex.network:8048 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

<details>
<summary><b>Windows · 启动命令</b></summary>

将 `rig01` 换成这台电脑的名字。解压 [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip)，在解压出的文件夹里打开命令行

```bat
miner.exe --proxy stratum+ssl://prl.kryptex.network:8048 --address YOUR_PRL_ADDRESS --worker rig01
```

</details>

<details>
<summary><b>HiveOS · 导入飞行表</b></summary>

```json
{
  "name": "Kryptex_Pearl",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+ssl://prl.kryptex.network:8048",
        "miner": "pearlfortune",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz",
        "user_config": ""
      },
      "pool_geo": []
    }
  ]
}
```

</details>

<details>
<summary><b>Docker · 启动容器</b></summary>

先装好 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy stratum+ssl://prl.kryptex.network:8048 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

[pool.kryptex.com/prl](https://pool.kryptex.com/prl)

</details>

---

<details name="pool">
<summary><b>Peryn</b>　 · 　软件抽水 1%　 · 　PRL 地址</summary>

将 `YOUR_PRL_ADDRESS` 换成你的 PRL 收款地址。HiveOS 飞行表保留 `%WAL%`。

<details>
<summary><b>Linux · 下载并启动</b></summary>

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy stratum+ssl://pool.peryn.ai:3443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

<details>
<summary><b>Windows · 启动命令</b></summary>

将 `rig01` 换成这台电脑的名字。解压 [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip)，在解压出的文件夹里打开命令行

```bat
miner.exe --proxy stratum+ssl://pool.peryn.ai:3443 --address YOUR_PRL_ADDRESS --worker rig01
```

</details>

<details>
<summary><b>HiveOS · 导入飞行表</b></summary>

```json
{
  "name": "Peryn_Pearl",
  "isFavorite": false,
  "items": [
    {
      "coin": "PRL",
      "pool_ssl": false,
      "dpool_ssl": false,
      "miner": "custom",
      "miner_alt": "pearlfortune",
      "miner_config": {
        "url": "stratum+ssl://pool.peryn.ai:3443",
        "miner": "pearlfortune",
        "template": "%WAL%.%WORKER_NAME%",
        "install_url": "https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz",
        "user_config": ""
      },
      "pool_geo": []
    }
  ]
}
```

</details>

<details>
<summary><b>Docker · 启动容器</b></summary>

先装好 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy stratum+ssl://pool.peryn.ai:3443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

[peryn.ai](https://peryn.ai/)

</details>
