
const newsData = [
    {
        tag: "GO",
        title: "Golang / V2 JSON",
        content: "Go'nun yeni encoding/json/v2 paketi yolda, performans çıtası yükseliyor.",
        keywords: "Performance, Native, Clean"
    },
   
];

function renderNews() {
    const container = document.getElementById('news-container');
    container.innerHTML = newsData.map(news => `
        <div class="bg-[#111111] border border-zinc-800 p-6 rounded-2xl transition-all duration-300 card-hover">
            <div class="flex items-center gap-3 mb-4">
                <div class="w-10 h-10 rounded-lg blonde-bg flex items-center justify-center text-black font-bold">${news.tag}</div>
                <h3 class="font-bold text-lg">${news.title}</h3>
            </div>
            <p class="text-zinc-400 text-sm leading-relaxed mb-4">${news.content}</p>
            <div class="pt-4 border-t border-zinc-900 text-[10px] mono text-zinc-600 uppercase tracking-tighter">
                Keywords: ${news.keywords}
            </div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', renderNews);