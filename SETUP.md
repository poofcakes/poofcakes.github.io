# Local Development Setup

## Previewing
Pages share one wrapper, `_layouts/default.html` (window, navigation, banner, ticker, footer). Each page holds only its settings (between the `---` lines) and its own content, so it needs Jekyll to preview: opening `index.html` directly shows an unstyled fragment.

## Jekyll setup (macOS)
GitHub Pages runs Ruby 3.3, so use the same locally. Newer Ruby versions fail to install the gems.

```bash
brew install ruby@3.3
export PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH"
bundle install
```

## Run the site
```bash
PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH" bundle exec jekyll serve --livereload
```
Then open http://localhost:4000.
