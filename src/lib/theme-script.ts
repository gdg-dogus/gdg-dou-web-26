/**
 * next-themes'in dışında kalan sayfalar (kök yönlendirme, 404) için: kullanıcının seçtiği temayı
 * sayfa çizilmeden uygular. `<script>` içinde satır içi kullanılır; sabittir, dışarıdan girdi almaz.
 */
export const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;
