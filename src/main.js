import './style.css'

document.querySelector('#app').innerHTML = `
  <section class="shell" aria-labelledby="page-title">
    <p class="eyebrow">Development environment</p>
    <h1 id="page-title">Oodhouse is up and running.</h1>
    <p class="lede">
      The Docker-based Vite workspace is ready for the first product iteration.
      Edit <code>src/main.js</code> to get started with instant hot reload.
    </p>
    <div class="status" role="status">
      <span class="status-dot" aria-hidden="true"></span>
      <span>Development server connected</span>
    </div>
  </section>
`
