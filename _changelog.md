# aws-lite changelog
---


## [0.24.3] 2026-12-15

### Fixed

- Updated vendored dependencies; fixes #226, thanks @taxor03

---

## [0.24.2] 2026-10-25

### Fixed

- `SNS.Publish` now allows for sending large SNS publish payloads by using POST requests

---

## [Unreleased]

### Fixed

- `S3.Upload` no longer sends object params such as `ContentType`, `ACL` or `Metadata` with `UploadPart`, `CompleteMultipartUpload` and `AbortMultipartUpload`. `ContentType` replaced the XML content type of `CompleteMultipartUpload`, which S3 rejected as malformed.
- `S3.Upload` now uploads a buffer or string `Body`; it failed with `The _read() method is not implemented`
- `S3.Upload` no longer drops the end of a stream whose single chunk is larger than `ChunkSize`; the upload succeeded with a truncated object
- `S3.Upload` now uploads an empty `Body` as one empty part, instead of crashing the process with an uncaught `TypeError`
- `S3.Upload` now pauses reading while `Concurrency` parts are buffered and concatenates each part once, instead of buffering the whole stream and copying it on every chunk; a 25 MB stream peaked at ~+560 MB RSS with the defaults, now ~+50 MB

---

## [0.24.1] 2026-10-16

### Changed

- Added `paginate` and `paginator` to `AwsLiteRequest` type

---

## [0.24.0] 2026-09-25

### Changed

- Breaking change: `aws-lite` client and all plugins now require Node.js 22 or later (was 16); CI now tests Node.js 22.x, 24.x, and 26.x

### Fixed

- Testing helpers now return empty values instead of throwing for unissued method-specific request and response lookups; fixes #191
- Retryable error codes are now found in XML error payloads and in the `x-amzn-errortype` response header, in addition to the `code` / `name` / `__type` / `type` payload properties already checked.
- Each retry attempt is now signed with a fresh timestamp. `aws4` mutates the object it signs, writing `X-Amz-Date` into its headers and reusing that value if it is still present on the next call. This could result in failure from an expired signature.
- Conform to AWS CLI's interpretation of comments in ini files. The AWS CLI does not support inline comments for key-value pairs. Comments are only supported by starting a line with `#`. This has implications for correctly supporting lookup of cached SSO sessions.
---

## [0.23.7] 2026-06-09

### Fixed

- `S3.PutObject` now gets `Content-Length` from the UTF-8 byte length of a string `Body` instead of its JS string length. Multi-byte characters (emoji, accented letters, CJK) were under counting `Content-Length`. The truncated body caused S3 to reject the upload with a 400 error.
---

## [0.23.6] 2025-04-10

### Added

- Added `method` to `AwsLiteRequest` type

---

## [0.23.3 - 0.23.5] 2026-03-06

### Fixed

- Types for various methods fixed: `S3.Upload` method response type now defines a custom and existent type, all methods previously referencing a non-existent `stream` type now correctly reference `Readable` instead; thanks @Zegnat!
- Types allow for providing `region` override on any aws-lite method

---

## [0.23.2] 2025-04-27

### Fixed

- When run in testing mode, client no longer uses or relies on AWS credentials, and instead uses dummy creds; fixes #187

---

## [0.23.1] 2025-03-23

### Added

- Added types for the `testing` interface

## [0.23.0] 2025-01-31

### Added

- Added support for autoloading plugins in Node.js 22.x

### Changed

- Updated dependencies

---

## [0.22.3 - 0.22.4] 2024-07-31

### Changed

- Updated metadata

---

## [0.22.0 - 0.22.2] 2024-07-10

### Added

- Added support for the AWS credential provider chain, including:
  - Support for acquiring AWS credentials via SSO (AWS IAM Identity Center)
  - Support for acquiring AWS credentials in ECS, EC2, and other environments that use IMDSv2
  - Increased support for creds and other various kinds of configuration via AWS config files (`~/.aws/config`)
  - Learn more at: http://aws-lite.org/configuration#credential-provider-chain-details
- Added support for async iterator pagination by specifying `iterator` as the pagination type


### Changed

- Minor performance improvement: only ever load AWS credentials / config once per client instantiation
- Minor performance improvement: additional read caching of files / data loaded during instantiation

---

## [0.21.11] 2024-06-28

### Added

- Added support for accepting pagination cursors via headers


### Fixed

- Improved reliability and performance of debug output of response body

---

## [0.21.10] 2024-06-13

### Added

- Added comment support to config ini files, removed ~20KB dependency, improving initialization and installation times; fixes #142, big ups to @mhart!

---

## [0.21.9] 2024-06-11

### Added

- Pass instantiated client to plugin `utils` methods

---

## [0.21.8] 2024-06-10

### Changed

- Pass plugins the shared AWS JSON (un)marshall methods, which can accept `awsjsonMarshall` / `awsjsonUnmarshall` config options

---

## [0.21.7] 2024-05-21

### Fixed

- Fixed regression caused by previous fix

---

## [0.21.6] 2024-05-20

### Fixed

- Fixed issue where `aws4` mutates values passed as references, possibly breaking sequential requests; thanks @w5mix!

---

## [0.21.5] 2024-05-18

### Changed

- Increased retry latency to better match AWS SDK v3's behavior; should improve #127; thanks @alexbepple!

---

## [0.21.4] 2024-05-16

### Changed

- Increase verbosity of debug output: include paginated requests, include full req / res bodies (if strings)

---

## [0.21.3] 2024-05-14

### Changed

- Updated dependencies


### Fixed

- Inspect error payloads for clock skew, throttling, and transient error codes; fixes #127
- Update Node.js connection error codes

---

## [0.21.2] 2024-05-08

### Fixed

- Fixed issue where pagination may break if the API that accepts multiple `cursor`s returns only a subset of possible `token`s

---

## [0.21.1] 2024-04-26

### Fixed

- Allow paginator to accept nested tokens
  - Because XML, of course

---

## [0.21.0] 2024-04-25

### Added

- Added `streamResponsePayload` request parameter to return the response payload as a Node.js stream; partially fixes #65

---

## [0.20.0] 2024-03-07

### Added

- Added `awsjsonMarshall` / `awsjsonUnmarshall` config options
- Added pagination support for `cursor` / `token` arrays for APIs that paginate with multiple tokens
- Added XML namespace support via `xmlns` property

---

## [0.19.0] 2024-02-28

### Added

- Added low-level retries with jitter / backoff; fixes #106

---

## [0.18.0] 2024-02-15

### Added

- Added integrated testing API; fixes #102
  - Read more at https://aws-lite.org/testing-api
  - Feature should be considered experimental


### Changed

- Removed Node.js 14.x support

---

## [0.17.3] 2024-02-22

### Added

- Enable debug mode via `AWS_LITE_DEBUG` environment variable


### Changed

- Chill out plugin debug enumeration a bit

---

## [0.17.2] 2024-02-08

### Fixed

- Changed variable name for extra strict bundlers; fixes #99

---

## [0.17.0 - 0.17.1] 2024-02-06

### Added

- Client config option `verifyService` (default: `true`) can be set to `false` to skip checking service name against the internal list of known AWS services on all requests
  - This option is also considered when loading and validating plugins
- Request param `verifyService` (default: `true`) does the same, on a per-request basis


### Changed

- By default, plugins must be loaded manually as objects or import / require statements
  - String identifiers are no longer accepted
  - Examples:
    - `import dynamodb from '@aws-lite/dynamodb'; await awsLite({ plugins: [ dynamodb ] })`
    - `const dynamodb = require('@aws-lite/dynamodb'); await awsLite({ plugins: [ dynamodb ] })`
    - `await awsLite({ plugins: [ import('@aws-lite/dynamodb') ] })`
    - `await awsLite({ plugins: [ await import('@aws-lite/dynamodb') ] })`
    - `await awsLite({ plugins: [ require('@aws-lite/dynamodb') ] })`
- `autoloadPlugins` is disabled by default; it is no longer suggested for production use, and should generally be used for quick local iteration
- These changes pertain to / resolve RFC #96

---

## [0.16.1] 2024-02-04

### Fixed

- Refactor plugin autoloading strategy to more reliably find aws-lite plugins; hopefully fixes #94
  - This should hopefully resolve issues where attempting to find aws-lite plugins in node_modules may be impossible if the dependency tree is not flat

---

## [0.16.0] 2024-02-03

### Added

- Added `rawResponsePayload` request parameter to disable automatic JSON + XML parsing of responses

---

## [0.15.0 - 0.15.1] 2024-01-29

### Added

- Added `endpoint` param (and `url` alias); fixes #82
- (Mostly) conform to WHATWG URL standard component names for custom endpoint configuration; fixes #86
  - Config param `endpointPrefix` is now `pathPrefix`
  - Request param `endpoint` is now `path`
- Display full `authorization` header with signature redacted in debug mode
- Display plugin loading in debug mode
- Added STS to semi-global services
- Added some missing types


### Changed

- Improved protocol validation
- Improved duplicate slash improvement in path construction
- Updated deps


### Removed

- Removed `json` payload alias
  - An early idea that didn't really make sense as time went on!

---

> Note: this changelog is intentionally named `_changelog.md` to ensure npm will ignore it during publishing, thereby not taking up any additional space on disk after install
