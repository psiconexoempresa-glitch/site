// Marca "Planos" no menu enquanto a seção de planos está na tela. Não coleta nem envia nada.
const planos = document.getElementById("planos");
const inicio = document.querySelector('header li a[href="index.html"]');
const linkPlanos = document.querySelector('header a[href="#planos"]');
new IntersectionObserver(([secao]) => {
  const [ativo, outro] = secao.isIntersecting ? [linkPlanos, inicio] : [inicio, linkPlanos];
  outro.removeAttribute("aria-current");
  ativo.setAttribute("aria-current", ativo === linkPlanos ? "location" : "page");
}, { rootMargin: "-35% 0px -64% 0px" }).observe(planos);
