.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara2005 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara2005 demo
grafico:
	./bin/ara2005 grafico assets/grafico.svg
serve:
	./bin/ara2005 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara2005 grafico /tmp/ara2005-grafico-check.svg
	diff assets/grafico.svg /tmp/ara2005-grafico-check.svg
	./bin/ara2005 demo > /dev/null
	./bin/ara2005 plan exemplo/entrada.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
