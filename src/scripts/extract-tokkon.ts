import fs from 'fs';
import path from 'path';

async function extractData() {
  const filePath = path.join(process.cwd(), 'tokkon_der.txt');
  const content = fs.readFileSync(filePath, 'utf-8');

  console.log('Extracting Board Members...');
  const boardMembers = [];
  const seenMembers = new Set();

  // Pattern A: Footer Contact
  const footerPattern = /<strong>Genel (Başkan|sekreter|Sekreter Yrd) ([^<]+)<\/strong>/gi;
  let match;
  while ((match = footerPattern.exec(content)) !== null) {
    const name = match[2].trim();
    if (!seenMembers.has(name)) {
      boardMembers.push({
        fullName: name,
        title: match[1].trim(),
        memberType: match[1].toLowerCase().includes('başkan') ? 'president' : 'member',
      });
      seenMembers.add(name);
    }
  }

  // Pattern B: Search for names with "Sayın"
  // But be careful: news often say "Sayın X Y'yi ziyaret etti".
  // Let's only take long names and avoid those known to be external (like Valimiz, Kaymakamımız)
  const sayinPattern = /Sayın ([A-ZÇĞİÖŞÜ][a-zçğıöşü]+\s+[A-ZÇĞİÖŞÜ][a-zçğıöşü]+(?:\s+[A-ZÇĞİÖŞÜ][a-zçğıöşü]+)?)/g;
  while ((match = sayinPattern.exec(content)) !== null) {
     const name = match[1].trim();
     const context = content.substring(match.index - 50, match.index + 100);
     const isExternal = /Vali|Kaymakam|Müdür|Belediye Başkanı|Milletvekili|Rektör/.test(context);
     
     if (!seenMembers.has(name) && name.split(' ').length >= 2 && !isExternal) {
        boardMembers.push({
           fullName: name,
           title: 'Yönetim Kurulu Üyesi',
           memberType: 'member'
        });
        seenMembers.add(name);
     }
  }

  // Extract Districts (İlçeler)
  const districtPattern = /href="https:\/\/tokkon\.com\/([^/"]+)\/"[\s\S]*?<span class="elementor-button-text">([^<]+)<\/span>/gi;
  const districts = [];
  const seenSlugs = new Set();
  while ((match = districtPattern.exec(content)) !== null) {
    const slug = match[1].trim();
    const name = match[2].trim();
    if (!['yonetim-kurulu', 'iletisim', 'galeri', 'akelyazilim', 'feed'].includes(slug) && !seenSlugs.has(slug)) {
      districts.push({ name, slug });
      seenSlugs.add(slug);
    }
  }

  // Extract Announcements (News)
  const newsPattern = /<div class="ticker-content">[\s\S]*?<a href="([^"]+)" class="ticker-content-link">([^<]+)<\/a>/gi;
  const announcements = [];
  while ((match = newsPattern.exec(content)) !== null) {
    announcements.push({
      title: match[2].trim(),
      url: match[1].trim(),
      date: new Date().toISOString(), // Fallback
      content: match[2].trim(), // Use title for now
      status: 'published'
    });
  }

  console.log(`Summary: ${boardMembers.length} members, ${districts.length} districts, ${announcements.length} news found.`);

  const data = { boardMembers, districts, announcements };
  fs.writeFileSync('extracted_data.json', JSON.stringify(data, null, 2));
  console.log('Data saved to extracted_data.json');
}

extractData();
