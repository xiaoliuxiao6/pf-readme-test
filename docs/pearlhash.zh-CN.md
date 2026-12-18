# PRL（pearlhash）现成命令

[返回首页](../README.zh-CN.md)

把 `YOUR_PRL_ADDRESS` 换成你的 PRL 地址。Windows 把 `rig01` 换成这台电脑的名字。

点开你的矿池：

<details name="pool">
<summary><b>PF 矿池 · 软件抽水 0%</b></summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy global.pearlfortune.org:443 \
  --proxy jp.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

**HiveOS**：导入飞行表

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

**Windows**：解压 [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip)，在解压出的文件夹里打开命令行

```bat
miner.exe --proxy global.pearlfortune.org:443 --proxy jp.pearlfortune.org:443 --address YOUR_PRL_ADDRESS --worker rig01
```

**Docker**：先装好 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy global.pearlfortune.org:443 \
  --proxy jp.pearlfortune.org:443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

<details name="pool">
<summary><b>F2Pool · 软件抽水 1%</b></summary>

`YOUR_F2POOL_ACCOUNT` 填 F2Pool 账号名，不是钱包地址。

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy stratum+tcp://pearl.f2pool.com:5500 \
  --address YOUR_F2POOL_ACCOUNT \
  --worker "$(hostname)"
```

**HiveOS**：导入飞行表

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

**Windows**：解压 [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip)，在解压出的文件夹里打开命令行

```bat
miner.exe --proxy stratum+tcp://pearl.f2pool.com:5500 --address YOUR_F2POOL_ACCOUNT --worker rig01
```

**Docker**：先装好 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy stratum+tcp://pearl.f2pool.com:5500 \
  --address YOUR_F2POOL_ACCOUNT \
  --worker "$(hostname)"
```

</details>

<details name="pool">
<summary><b>Kryptex · 软件抽水 1%</b></summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy stratum+ssl://prl.kryptex.network:8048 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

**HiveOS**：导入飞行表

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

**Windows**：解压 [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip)，在解压出的文件夹里打开命令行

```bat
miner.exe --proxy stratum+ssl://prl.kryptex.network:8048 --address YOUR_PRL_ADDRESS --worker rig01
```

**Docker**：先装好 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy stratum+ssl://prl.kryptex.network:8048 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>

<details name="pool">
<summary><b>Peryn · 软件抽水 1%</b></summary>

**Linux**

```sh
wget https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/pearlfortune-v2.4.7.tar.gz
tar xzf pearlfortune-v2.4.7.tar.gz && cd pearlfortune

"$(./pick-miner.sh)" \
  --proxy stratum+ssl://pool.peryn.ai:3443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

**HiveOS**：导入飞行表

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

**Windows**：解压 [miner-windows-v2.4.7.zip](https://github.com/pearlfortune/pearl-miner/releases/download/v2.4.7/miner-windows-v2.4.7.zip)，在解压出的文件夹里打开命令行

```bat
miner.exe --proxy stratum+ssl://pool.peryn.ai:3443 --address YOUR_PRL_ADDRESS --worker rig01
```

**Docker**：先装好 [NVIDIA Container Toolkit](https://docs.nvidia.com/datacenter/cloud-native/container-toolkit/latest/install-guide.html)

```sh
docker run -d --name pearl-miner --restart unless-stopped --gpus all pearlfortune/pearl-miner:v2.4.7 \
  --proxy stratum+ssl://pool.peryn.ai:3443 \
  --address YOUR_PRL_ADDRESS \
  --worker "$(hostname)"
```

</details>
