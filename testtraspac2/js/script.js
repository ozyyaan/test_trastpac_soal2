// Fungsi untuk mendapatkan artikel dari textarea
function getArticle() {
    return document.getElementById('articleInput').value.trim();
}

// Fungsi untuk membersihkan teks (menghilangkan tanda baca tertentu)
function cleanText(text) {
    return text.toLowerCase();
}

// Fungsi untuk mengekstrak kata-kata dari teks
function extractWords(text) {
    // Menghilangkan tanda baca dan memecah menjadi kata-kata
    const words = text
        .replace(/[^\w\s\-]/g, ' ') // Ganti tanda baca dengan spasi
        .split(/\s+/) // Pisahkan berdasarkan spasi
        .filter(word => word.length > 0); // Hapus string kosong
    
    return words;
}

// ===== FITUR 1: PENCARIAN KATA =====
document.getElementById('searchBtn').addEventListener('click', function() {
    const article = getArticle();
    const searchWord = document.getElementById('searchWord').value.trim().toLowerCase();
    
    if (!article) {
        alert('Silakan masukkan artikel terlebih dahulu!');
        return;
    }
    
    if (!searchWord) {
        alert('Silakan masukkan kata yang ingin dicari!');
        return;
    }
    
    // Ekstrak kata-kata dan hitung
    const words = extractWords(article);
    const count = words.filter(word => word.toLowerCase() === searchWord.toLowerCase()).length;
    
    // Tampilkan hasil
    const searchResult = document.getElementById('searchResult');
    const searchOutput = document.getElementById('searchOutput');
    
    if (count > 0) {
        searchOutput.innerHTML = `Kata "<strong>${searchWord}</strong>" ditemukan sebanyak <strong>${count}</strong> kali`;
    } else {
        searchOutput.innerHTML = `Kata "<strong>${searchWord}</strong>" tidak ditemukan dalam artikel`;
    }
    
    searchResult.classList.remove('hidden');
});

// ===== FITUR 2: PENGGANTIAN KATA =====
document.getElementById('replaceBtn').addEventListener('click', function() {
    const article = getArticle();
    const replaceWord = document.getElementById('replaceWord').value.trim();
    const replaceWith = document.getElementById('replaceWith').value.trim();
    
    if (!article) {
        alert('Silakan masukkan artikel terlebih dahulu!');
        return;
    }
    
    if (!replaceWord) {
        alert('Silakan masukkan kata yang ingin diganti!');
        return;
    }
    
    if (!replaceWith) {
        alert('Silakan masukkan kata pengganti!');
        return;
    }
    
    // Ganti kata dengan highlight
    // Menggunakan regex untuk mengganti semua kemunculan kata (case-insensitive)
    const regex = new RegExp(`\\b${escapeRegex(replaceWord)}\\b`, 'gi');
    let replacedArticle = article.replace(regex, `<span class="replaced">${replaceWith}</span>`);
    
    // Tampilkan hasil
    const replaceResult = document.getElementById('replaceResult');
    const replaceOutput = document.getElementById('replaceOutput');
    
    replaceOutput.innerHTML = replacedArticle;
    replaceResult.classList.remove('hidden');
});

// Fungsi helper untuk escape regex
function escapeRegex(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// ===== FITUR 3: PENGURUTAN KATA =====
document.getElementById('sortBtn').addEventListener('click', function() {
    const article = getArticle();
    
    if (!article) {
        alert('Silakan masukkan artikel terlebih dahulu!');
        return;
    }
    
    // Ekstrak kata-kata
    let words = extractWords(article);
    
    // Hapus duplikat dengan Set, lalu urutkan
    const uniqueWords = [...new Set(words.map(w => w.toLowerCase()))];
    uniqueWords.sort((a, b) => a.localeCompare(b, 'id'));
    
    // Tampilkan hasil
    const sortResult = document.getElementById('sortResult');
    const sortOutput = document.getElementById('sortOutput');
    
    sortOutput.innerHTML = ''; // Clear previous results
    
    uniqueWords.forEach(word => {
        const wordTag = document.createElement('div');
        wordTag.className = 'word-tag';
        wordTag.textContent = word;
        sortOutput.appendChild(wordTag);
    });
    
    sortResult.classList.remove('hidden');
});

// ===== FITUR 4: RESET SEMUA =====
document.getElementById('resetBtn').addEventListener('click', function() {
    if (confirm('Apakah Anda yakin ingin mereset semua data?')) {
        // Reset input
        document.getElementById('articleInput').value = '';
        document.getElementById('searchWord').value = '';
        document.getElementById('replaceWord').value = '';
        document.getElementById('replaceWith').value = '';
        
        // Sembunyikan hasil
        document.getElementById('searchResult').classList.add('hidden');
        document.getElementById('replaceResult').classList.add('hidden');
        document.getElementById('sortResult').classList.add('hidden');
        
        // Clear hasil
        document.getElementById('searchOutput').innerHTML = '';
        document.getElementById('replaceOutput').innerHTML = '';
        document.getElementById('sortOutput').innerHTML = '';
    }
});

// ===== BONUS: ENTER KEY SUPPORT =====
document.getElementById('searchWord').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('searchBtn').click();
    }
});

document.getElementById('replaceWord').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('replaceBtn').click();
    }
});

document.getElementById('replaceWith').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('replaceBtn').click();
    }
});
