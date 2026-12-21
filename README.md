# Offline Audio Extractor

Offline Audio Extractor saves sound from local video files in Chrome, including when your computer is disconnected from the internet. Install Audio Extractor once, open its workspace, and choose a recording from your device. You can export MP3, WAV, or M4A and keep a full soundtrack or a specific time range.

Download: https://chromewebstore.google.com/detail/audio-extractor-from-vide/gihfgfnkcmnlcockcjnackjddblpocjk?utm_source=github

[![Alt text](https://developer.chrome.com/static/docs/webstore/branding/image/HRs9MPufa1J1h5glNhut.png)](https://chromewebstore.google.com/detail/audio-extractor-from-vide/gihfgfnkcmnlcockcjnackjddblpocjk?utm_source=github)

## Prepare before working offline

Install the extension from the Chrome Web Store while connected. Its conversion engine is included in the installed package. Keep the video you want to process on your computer so it is available during the offline session.

This workflow is useful when reviewing a saved lecture while travelling, preparing an interview excerpt on a laptop, or processing a recording on an unreliable connection. The file is converted on your device, and the extension's workspace runs in its own Chrome tab.

## Extract audio during an offline session

1. Open Chrome and click Audio Extractor's toolbar icon.
2. Select **Choose a video** and open the video saved on your device.
3. Choose **MP3**, **WAV**, or **M4A** for the output.
4. For MP3 or M4A, select a bitrate. Enable **Extract a time range** for an excerpt.
5. Select **Extract audio** and keep the completed download in your chosen folder.

The conversion settings stay available while that tab remains open. You can choose a different output format and extract again from the same video. Closing the workspace clears its session, so keep any downloads you want before closing Chrome.

## Pick a format for the next step

| Format | A useful offline task |
|---|---|
| MP3 | A smaller listening copy of a recorded talk |
| WAV | Uncompressed audio to import into an editing project |
| M4A | A compact AAC file for a compatible player or workflow |

MP3 and M4A offer 128, 192, 256, and 320 kbps. WAV stores 16-bit PCM at the source sample rate. The source recording determines the detail available in every format.

## Files, privacy, and limits

The extension processes one video at a time. Common accepted containers include MP4, MOV, WebM, MKV, AVI, and MPEG, depending on the audio codec inside. Extraction uses the default audio track, falling back to the first audio track, and exports stereo.

The input limit is 128 MiB for the entire video. The output limit is 256 MiB. Long WAV exports may require a shorter time range or a compressed format. Video preview support follows Chrome's codecs, while the installed conversion engine handles extraction.

Chosen files remain in the local browser workspace during conversion. The extension requires no account and processes the recording without a server upload.

**[Open Audio Extractor in the Chrome Web Store](https://chromewebstore.google.com/detail/audio-extractor-from-vide/gihfgfnkcmnlcockcjnackjddblpocjk?utm_source=github)**
