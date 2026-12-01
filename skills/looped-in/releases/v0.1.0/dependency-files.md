# Dependency file identities

Verify external copies against these identities before loading them. This release includes
metadata only. Read [dependencies](dependencies.md) for installation, retention, host and
execution constraints. A matching hash establishes bytes, not compatibility or signed provenance.

## Architecture closure

Source: [Matt Pocock skills](https://github.com/mattpocock/skills/tree/5863806dd4e15c63174bee4e7515a4256792ecfa),
commit `5863806dd4e15c63174bee4e7515a4256792ecfa`. All 14 retained files matched that commit's Git
blob identities on 2026-11-16; the SHA-256 values below identify the same bytes. Preserve the MIT
license, copyright 2026 Matt Pocock. Paths are relative to the external package root.

| File | SHA-256 |
|---|---|
| `LICENSE` | `0e7ac423bf2c6e223b7c5b156f8cf72da49d748e56a1641402c31f22ad07dbb5` |
| `skills/engineering/codebase-design/DEEPENING.md` | `f3dd099ce99289bd213914d8ee3e2429b78309c3957ca4583f7659551b1d53c1` |
| `skills/engineering/codebase-design/DESIGN-IT-TWICE.md` | `c222ab5a82e0405672eb9062d62496139a08828e45d07fc5f18e4952c10fac1a` |
| `skills/engineering/codebase-design/SKILL.md` | `2c20617f87ec8af6a434859f381b2f061a69b530444e74eb39e78bb016a6d1e2` |
| `skills/engineering/codebase-design/agents/openai.yaml` | `edebc9e4fcfe102114012575eaa9600b9b5fd08c311664f389c36e7bc717740f` |
| `skills/engineering/domain-modeling/ADR-FORMAT.md` | `944c92aa790e8fbdc9199640b170979abb8a34ba8d0fe18c2a01a63bce140ca0` |
| `skills/engineering/domain-modeling/GLOSSARY-FORMAT.md` | `21dcc40cdec8e151a829b98ab1517c1867bc444e3665134a98c6983411996801` |
| `skills/engineering/domain-modeling/SKILL.md` | `7b925d7b1e341a2eeae33ad68a8a8c0ab889a38ddd22a7598e4c240e5a7556a3` |
| `skills/engineering/domain-modeling/agents/openai.yaml` | `f6bf2aa996c6e6f53fdd0708e18a0d16a56aed8322cca59fedbe3c0d2c75f06b` |
| `skills/engineering/improve-codebase-architecture/HTML-REPORT.md` | `581e8bb5a521e46bbda8ca7e19b15948bed882187108092ebb90c62513b77528` |
| `skills/engineering/improve-codebase-architecture/SKILL.md` | `35b03a3db61e0f5aa333ea59b54963e45a3d2ace6649b2ef4f9576603e2582a6` |
| `skills/engineering/improve-codebase-architecture/agents/openai.yaml` | `c8cb20f68ebf0edb4e497bc11ae5fcaa196004e661cd189015b04f4109ced7f1` |
| `skills/productivity/grilling/SKILL.md` | `a146842ed93ca43d833550fa9adf02e58cb63c83fea9d4b4522995b82242d4e2` |
| `skills/productivity/grilling/agents/openai.yaml` | `1411d7df7d99b7e621a1ff8283c8133cc2464be63d064e52d8ce169c6800ee9b` |

## Tool assets

These published asset digests come from release metadata retained on 2026-11-13. They are
packaged provenance, not a fresh asset download. On 2026-11-16 the retained macOS arm64
executables matched the recorded hashes and reported the pinned versions. Other assets below
have not been downloaded or executed for this validation. Windows and Linux remain unverified.
No signature or build reproducibility was independently verified.

Gitleaks source: commit `83d9cd684c87d95d656c1458ef04895a7f1cbd8e`,
[MIT license](https://github.com/gitleaks/gitleaks/blob/83d9cd684c87d95d656c1458ef04895a7f1cbd8e/LICENSE).
Lefthook source: commit `eb4e504b7c1d1ea6cb1fd29542431cb6d1a93a03`, peeled from annotated tag
object `85141db4e1fda882e2e7eadb7706f3ae44b177d3`,
[MIT license](https://github.com/evilmartians/lefthook/blob/eb4e504b7c1d1ea6cb1fd29542431cb6d1a93a03/LICENSE).
These source identities were resolved from public Git refs on 2026-11-16. Asset checksums alone
do not prove that a binary was built from those source commits.

| Asset | Published SHA-256 |
|---|---|
| [gitleaks_8.30.1_checksums.txt](https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_checksums.txt) | `061476c21adaf5441516f96f185c1a4706a83cd6329b9b38762271b3d4a52fae` |
| [gitleaks_8.30.1_darwin_arm64.tar.gz](https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_darwin_arm64.tar.gz) | `b40ab0ae55c505963e365f271a8d3846efbc170aa17f2607f13df610a9aeb6a5` |
| [gitleaks_8.30.1_darwin_x64.tar.gz](https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_darwin_x64.tar.gz) | `dfe101a4db2255fc85120ac7f3d25e4342c3c20cf749f2c20a18081af1952709` |
| [gitleaks_8.30.1_linux_arm64.tar.gz](https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_linux_arm64.tar.gz) | `e4a487ee7ccd7d3a7f7ec08657610aa3606637dab924210b3aee62570fb4b080` |
| [gitleaks_8.30.1_linux_armv6.tar.gz](https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_linux_armv6.tar.gz) | `5c2a4ee657a27614e10352bed2b8f1018ef9b05fc6c037cf737776bbe1255766` |
| [gitleaks_8.30.1_linux_armv7.tar.gz](https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_linux_armv7.tar.gz) | `8d39f0d94ba0d774b2282187656fb039a2d82893ec1fd6be7d7121aae759a57d` |
| [gitleaks_8.30.1_linux_x32.tar.gz](https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_linux_x32.tar.gz) | `a87ba11adab22b4d6c6ea28b2da60f09154d5c2fdb44d4b07015d1e0433daecb` |
| [gitleaks_8.30.1_linux_x64.tar.gz](https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_linux_x64.tar.gz) | `551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb` |
| [gitleaks_8.30.1_windows_arm64.zip](https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_windows_arm64.zip) | `b95f5e4f5c425cedca7ee203d9afd29597e692c4924a12ed42f970537c72cc0f` |
| [gitleaks_8.30.1_windows_x32.zip](https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_windows_x32.zip) | `190ad53db301eec3e90afe3a1a75270768b8ebf89e731345e19421c32c1ae1a1` |
| [gitleaks_8.30.1_windows_x64.zip](https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_windows_x64.zip) | `d29144deff3a68aa93ced33dddf84b7fdc26070add4aa0f4513094c8332afc4e` |
| [lefthook_2.2.2_Linux_aarch64](https://github.com/evilmartians/lefthook/releases/download/v2.2.2/lefthook_2.2.2_Linux_aarch64) | `a4d4bf78d902af1a148bf0662af08e13b791061e46e6e2183b0660eed96b43f6` |
| [lefthook_2.2.2_Linux_aarch64.gz](https://github.com/evilmartians/lefthook/releases/download/v2.2.2/lefthook_2.2.2_Linux_aarch64.gz) | `5e11944542e9889078d2300495882aa854d63854a664d09c5637df0bbc21c0e1` |
| [lefthook_2.2.2_Linux_arm64](https://github.com/evilmartians/lefthook/releases/download/v2.2.2/lefthook_2.2.2_Linux_arm64) | `a4d4bf78d902af1a148bf0662af08e13b791061e46e6e2183b0660eed96b43f6` |
| [lefthook_2.2.2_Linux_arm64.gz](https://github.com/evilmartians/lefthook/releases/download/v2.2.2/lefthook_2.2.2_Linux_arm64.gz) | `f28231481dc0539776165565d4c3a425a775b047030708b914d52ff91be3a536` |
| [lefthook_2.2.2_Linux_x86_64](https://github.com/evilmartians/lefthook/releases/download/v2.2.2/lefthook_2.2.2_Linux_x86_64) | `4fbf89eb7748c6aed84d833ee1a29edac48fae614468ca9a82896ec32f2800b6` |
| [lefthook_2.2.2_Linux_x86_64.gz](https://github.com/evilmartians/lefthook/releases/download/v2.2.2/lefthook_2.2.2_Linux_x86_64.gz) | `2b8d7fd52771f26d7a50260ef10cd6fe704d66f60102e566362b84da09884ab7` |
| [lefthook_2.2.2_MacOS_arm64](https://github.com/evilmartians/lefthook/releases/download/v2.2.2/lefthook_2.2.2_MacOS_arm64) | `049c648578c056a180519c4d8c31d5436dbb9df74369b2e29611aae99d7e9b36` |
| [lefthook_2.2.2_MacOS_arm64.gz](https://github.com/evilmartians/lefthook/releases/download/v2.2.2/lefthook_2.2.2_MacOS_arm64.gz) | `aef03ff2faaf87594068ec3ab794dcc1acd8d64f2aa3109785244c8359fbf15b` |
| [lefthook_2.2.2_MacOS_x86_64](https://github.com/evilmartians/lefthook/releases/download/v2.2.2/lefthook_2.2.2_MacOS_x86_64) | `b02f6ee5e87b54de138ea532dfdb42c4b88400b5f8cfab0900e5155fc81c1713` |
| [lefthook_2.2.2_MacOS_x86_64.gz](https://github.com/evilmartians/lefthook/releases/download/v2.2.2/lefthook_2.2.2_MacOS_x86_64.gz) | `016e560b0cc982f45df14c301509e05b5c4265655eea996495093cd0c632063a` |
| [lefthook_2.2.2_Windows_arm64.exe](https://github.com/evilmartians/lefthook/releases/download/v2.2.2/lefthook_2.2.2_Windows_arm64.exe) | `c4099a0f02bee626ab1110acfb51bb8701d4e7b4f73a22ec8cdd2c59a0070ad6` |
| [lefthook_2.2.2_Windows_arm64.gz](https://github.com/evilmartians/lefthook/releases/download/v2.2.2/lefthook_2.2.2_Windows_arm64.gz) | `87fe02d0ead34d28f2241ecd974d46a633838636e20148b221242c9ee41880a9` |
| [lefthook_2.2.2_Windows_i386.exe](https://github.com/evilmartians/lefthook/releases/download/v2.2.2/lefthook_2.2.2_Windows_i386.exe) | `dc77db23aa85540a7a94dd702f49ecf2ab432c7cb324953b1f8b81255843b3ae` |
| [lefthook_2.2.2_Windows_i386.gz](https://github.com/evilmartians/lefthook/releases/download/v2.2.2/lefthook_2.2.2_Windows_i386.gz) | `622913367f40d3bc98ba42c42e816fca82772459ff2ade82ed7feb5e4cbfd614` |
| [lefthook_2.2.2_Windows_x86_64.exe](https://github.com/evilmartians/lefthook/releases/download/v2.2.2/lefthook_2.2.2_Windows_x86_64.exe) | `d45842ed8c7c3d8931f779a6d7eb819cdd12251bdf9ff447352c975d6fcb5b7f` |
| [lefthook_2.2.2_Windows_x86_64.gz](https://github.com/evilmartians/lefthook/releases/download/v2.2.2/lefthook_2.2.2_Windows_x86_64.gz) | `980579c96db6df0064f7d831dd409cb9eac1c993a13bc936574507e9e075be52` |
| [lefthook_checksums.txt](https://github.com/evilmartians/lefthook/releases/download/v2.2.2/lefthook_checksums.txt) | `9b21b391288bbeb04eb3a2848a5a6bece90e5a0353b3e70064fd5e593b9775ce` |

The extracted macOS arm64 Gitleaks executable has SHA-256
`ba52fb1bfabbcde42f032afad3d6e0b19dff8ed105229a16e7caa338bbc0e84f`.
The directly downloaded macOS arm64 Lefthook executable has SHA-256
`049c648578c056a180519c4d8c31d5436dbb9df74369b2e29611aae99d7e9b36`.
Archive digests and extracted executable digests are different identities; compare like with like.
Retain every selected compatible version. A tool on PATH that matches an executable digest here
can be called checksum-verified; a match is evidence, not a requirement to use the tool.
