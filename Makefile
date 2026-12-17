.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1373 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1373 demo

grafico:
	./bin/ara1373 grafico assets/grafico.svg

serve:
	./bin/ara1373 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1373 grafico /tmp/ara1373-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1373-grafico-check.svg
	./bin/ara1373 demo > /dev/null
	./bin/ara1373 explore exemplo/rede.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
