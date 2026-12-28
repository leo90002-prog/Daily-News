import sherpa_onnx as so,soundfile as sf,glob
d='sherpa-onnx-whisper-base.en/base.en-'
r=so.OfflineRecognizer.from_whisper(d+'encoder.int8.onnx',d+'decoder.int8.onnx',d+'tokens.txt',num_threads=2)
for f in sorted(glob.glob('out/*.wav')):
    a,sr=sf.read(f,dtype='float32');s=r.create_stream();s.accept_waveform(sr,a);r.decode_stream(s);print(f,s.result.text)
