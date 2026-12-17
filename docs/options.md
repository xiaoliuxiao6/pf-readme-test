# PF Miner options

[English](./options.md) | [简体中文](./options.zh-CN.md) | [Back to home](../README.md)

These are the options of v2.4.7. Run the miner with `--help` to see the list for your version. `TIME` is written like `30`, `500ms` or `5m`; a plain number means seconds.

## Mining

| Option | What it does |
| --- | --- |
| `-a`, `--algorithm NAME` | `pearlhash`, `quantus` or `proxima`. If you leave it out, a QTC address selects `quantus`; everything else is `pearlhash` |
| `--proxy POOL` | Pool address. Repeat it to add backup pools |
| `--address ADDRESS` | Payout address or pool account. `ADDRESS.WORKER` also sets the worker name |
| `--worker NAME` | Worker name. The default is the host name |
| `--gpu-devices LIST` | GPUs to use. The default is `all` |
| `--gpu-hang-isolate on\|off` | `on` (default): a locked-up GPU is set aside until the next reboot and the others keep mining |

`--gpu-devices` takes `nvidia-smi` numbers such as `0,2`. To name a card no matter how the numbers change, use `pci:0000:81:00.0` or `uuid:GPU-…`.

## Pool connection

| Option | What it does |
| --- | --- |
| `--socks5 HOST:PORT` | Connect through a SOCKS5 proxy. With a login: `'socks5://USER:PASS@HOST:PORT'` |
| `--failover-after-secs N` | How long a pool may be down before the next one is used. Default 60 |
| `--reconnect-delay TIME` | Wait before the first reconnect, at most 30s |
| `--initial-connect-splay-secs N` | Random wait before the first connection. Default 3 |
| `--keepalive-interval TIME` | Send a ping after this much silence. Default 15s |
| `--keepalive-timeout TIME` | How long to wait for the ping reply. Default 45s |
| `--handshake-timeout TIME` | How long to wait for the pool login. Default 30s |
| `--initial-job-timeout TIME` | How long to wait for the first job. Default 30s |
| `--submit-ack-timeout TIME` | How long to wait for the reply to a share. Default 120s |

How to write a pool address:

| Format | Connection |
| --- | --- |
| `HOST:PORT` | Tries an encrypted connection first. Use this for PF Pool |
| `stratum+ssl://HOST:PORT` | Encrypted only |
| `stratum+tcp://HOST:PORT` | Not encrypted, for example F2Pool |

## Overclocking (Linux, root)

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
| `--power-save 1-3` | Lower the power draw. See [Power saving](./power-save.md) |

One value applies to every GPU. For separate values, list them in the order of the GPUs you use. `*` leaves a GPU unchanged: `--gpu-cclock '*,2540,1800'`.

These options do not work with Proxima or on Windows.

## Display and other

| Option | What it does |
| --- | --- |
| `--tui` | Live dashboard in the terminal |
| `--tui-interval TIME` | Dashboard refresh. Default 2s |
| `--tui-log-file PATH` | Write the log to this file while the dashboard is open. Use a full path |
| `--tui-charset auto\|unicode\|ascii` | Use `ascii` if the borders look garbled |
| `--no-telemetry` | Turn off the usage report. An anonymous heartbeat with version, uptime and fee counters remains |
| `--version` | Show the version |
| `--help` | Show the help text |

## Config file

You can keep your settings in a file, for example `config.toml`:

```toml
schema_version = 2

[identity]
worker = "rig01"

[mining]
address = "YOUR_PRL_ADDRESS"
proxies = ["global.pearlfortune.org:443", "jp.pearlfortune.org:443"]
gpu_devices = "all"

[overclock]
core_clock_mhz = [2900]
power_limit_w = [250]
```

Check the format, then start the miner with the file. The check does not catch a wrong address, so compare it yourself:

```sh
"$(./pick-miner.sh)" --config config.toml --check-config
"$(./pick-miner.sh)" --config config.toml
```

`--proxy`, `--address`, `--worker`, `--gpu-devices`, `--tui` and the pool timeouts cannot be used together with `--config`. Put them in the file. To see every setting by name, add `--print-effective-config=toml` to your normal start command.

## Restart automatically (Linux)

`start.sh` in the package restarts the miner 5 seconds after it exits. Set `WALLET_ADDRESS` at the top of the file, then run `./start.sh`. On Windows, `start-miner.bat` does the same.
