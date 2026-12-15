# Building a transformer in PyTorch

An encoder–decoder transformer built step by step in PyTorch, with a sequence reversal task.

**[▶ Try the live demo](https://angks.github.io/Simple-Transformer-from-Scratch/)**

Open [Transformer notebook.ipynb](Transformer%20notebook.ipynb) in Jupyter. Follow multi-head attention, positional encoding and feed-forward layers into the encoder and decoder blocks. The `ReverseDataset` example supplies paired sequences for the model. The saved notebook shows a missing `n_heads` argument during decoder initialization. Training is unfinished.

[Reference tutorial](https://medium.com/towards-data-science/a-complete-guide-to-write-your-own-transformers-29e23f371ddd)

## Browser demo

Download or clone this repository and open [web/index.html](web/index.html) in a browser. The demo runs locally without a build step.

Explore sinusoidal position vectors by changing the token index. The visualization isolates one part of the model and runs without PyTorch.
