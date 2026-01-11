NODE = NODE
BUN = bun 


.PHONY: install build dev start migrate docker

start:
	$(BUN) start

build:
	$(BUN) run build

install:
	$(BUN) install

docker:
	docker compose down && docker compose up --build