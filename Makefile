NODE = NODE
BUN = bun 


.PHONY: install build dev start

start:
	$(BUN) start

build:
	$(BUN) run build

install:
	$(BUN) install