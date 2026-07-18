async function loadIpInfo() {
const infoEl = document.getElementById('info');
const mapFrame = document.getElementById('mapFrame');

try {
const res = await fetch('https://ipwho.is/');
const data = await res.json();

if (!data.success) {
throw new Error(data.message || "Ma'lumot topilmadi");
}

infoEl.innerHTML = `
<p><b>IP:</b> ${data.ip}</p>
<p><b>Город:</b> ${data.city}</p>
<p><b>Страна:</b> ${data.country}</p>
<p><b>Провайдер:</b> ${data.connection?.isp || "noma'lum"}</p>
`;

mapFrame.src = `https://www.google.com/maps?q=${data.latitude},${data.longitude}&output=embed`;

} catch (err) {
 infoEl.innerHTML = `<p class="error">Xatolik: ${err.message}</p>`;
    }
}

loadIpInfo();