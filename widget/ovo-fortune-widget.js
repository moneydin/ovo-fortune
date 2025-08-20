// Widget básico Ovo Fortune
(function() {
  const box = document.createElement('div');
  box.style.border = "2px solid #4caf50";
  box.style.borderRadius = "12px";
  box.style.padding = "15px";
  box.style.margin = "15px 0";
  box.style.background = "#f9fff9";
  box.innerHTML = "<h3>🐣 Minhas Incubadoras</h3><p>Seu ovo está chocando e rendendo!</p>";
  document.body.prepend(box);
})();
