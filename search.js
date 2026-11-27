const search = document.getElementById('search')
const field = document.getElementById('filter')
const status = document.getElementById('search-status')
const categories = [...document.querySelectorAll('.category')].map((section) => ({
  section,
  entries: [...section.querySelectorAll('li')].map((entry) => ({
    entry,
    text: (entry.textContent + ' ' + entry.querySelector('a').getAttribute('href') +
      ' ' + section.querySelector('h3').textContent).toLowerCase(),
  })),
}))

function filterDocs() {
  const words = field.value.toLowerCase().trim().split(/\s+/).filter(Boolean)
  let count = 0
  for (const { section, entries } of categories) {
    let visible = 0
    for (const { entry, text } of entries) {
      const matches = words.every((word) => text.includes(word))
      entry.hidden = !matches
      if (matches) visible++
    }
    section.hidden = visible === 0
    count += visible
  }
  status.textContent = count ? `显示 ${count} 篇文档` : '没有匹配的文档'
}

field.addEventListener('input', filterDocs)
filterDocs()
search.hidden = false
