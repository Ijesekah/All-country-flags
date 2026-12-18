const flags = [
    //Africa North
    { name:"Algeria", code:"dz", continent:"Africa", direction:"North", capital:"Algiers"},
    { name:"Egypt", code:"eg", continent:"Africa", direction:"North", capital:"Cario"},
    { name:"Libya", code:"ly", continent:"Africa", direction:"North", capital:"Tripoli"},
    { name:"Morocco", code:"ma", continent:"Africa", direction:"North", capital:"Rabat"},
    { name:"Tunisia", code:"tn", continent:"Africa", direction:"North", capital:"Tunis"},
    { name:"Sudan", code:"sd", continent:"Africa", direction:"North", capital:"Khartoum"},
    //Africa West
    { name:"Nigeria", code:"ng", continent:"Africa", direction:"West", capital:"Abuja"},
    { name:"Ghana", code:"gh", continent:"Africa", direction:"West", capital:"Accra"},
    { name:"Senegal", code:"sn", continent:"Africa", direction:"West", capital:"Dakar"},
    { name:"Mali", code:"ml", continent:"Africa", direction:"West", capital:"Bamako"},
    { name:"Ivory Coast", code:"ci", continent:"Africa", direction:"West", capital:"Yamoussoukro"},
    { name:"Guinea", code:"gn", continent:"Africa", direction:"West", capital:"Conakry"},
    { name:"Burkina Faso", code:"bf", continent:"Africa", direction:"West", capital:"Ouagadougou"},
    { name:"Niger", code:"ne", continent:"Africa", direction:"West", capital:"Niamey"},
    { name:"Togo", code:"tg", continent:"Africa", direction:"West", capital:"Lome"},
    { name:"Benin", code:"bj", continent:"Africa", direction:"West", capital:"port-Novo"},
    { name:"Sierra Leone", code:"sl", continent:"Africa", direction:"West", capital:"Freetown"},
    { name:"Liberia", code:"lr", continent:"Africa", direction:"West", capital:"Monrovia"},
    { name:"Gambia", code:"gm", continent:"Africa", direction:"West", capital:"Banjul"},
    { name:"Guinea-Bissau", code:"gw", continent:"Africa", direction:"West", capital:"Bissau"},
    { name:"Cape Verde", code:"cv", continent:"africa", direction:"West", capital:"Praia"},
    { name:"Mauritania", code:"mr", continent:"Africa", direction:"West", capital:"Nouakchott"},
    //Africa East
    { name:"Kenya", code:"ke", continent:"Africa", direction:"East", capital:"Nairobi"},
    { name:"Ethopia", code:"et", continent:"Africa", direction:"East", capital:"Addis Ababa"},
    { name:"Tanzania", code:"tz", continent:"Africa", direction:"East", capital:"Dodoma"},
    { name:"Uganda", code:"ug", continent:"Africa", direction:"East", capital:"Kampala"},
    { name:"Somalia", code:"so", continent:"Africa", direction:"East", capital:"Mogadishu"},
    { name:"Rwanda", code:"rw", continent:"Africa", direction:"East", capital:"Kigali"},
    { name:"Burundi", code:"bi", continent:"Africa", direction:"East", capital:"Gitega"},
    { name:"Djibouti", code:"dj", continent:"Africa", direction:"East", capital:"Djibouti"},
    { name:"Eritrea", code:"er", continent:"Africa", direction:"East", capital:"Asmara"},
    { name:"South Sudan", code:"ss", continent:"Africa", direction:"East", capital:"Juba"},
    { name:"Madagascar", code:"mg", continent:"Africa", direction:"East", capital:"Antananarivo"},
    { name:"Mauritius", code:"mu", continent:"Africa", direction:"East", capital:"Port Louis"},
    { name:"Seychelles", code:"sc", continent:"Africa", direction:"East", capital:"Victoria"},
    { name:"Comoros", code:"km", continent:"Africa", direction:"East", capital:"Moroni"},
    //Africa South / Central
    { name:"Cameroon", code:"cm", continent:"Africa", direction:"West", capital:"Yaounde"},
    { name:"Chad", code:"td", continent:"Africa", direction:"North", capital:"N'Djamena"},
    { name:"Congo", code:"cg", continent:"Africa", direction:"West",capital:"Brazzaville"},
    { name:"DR Congo", code:"cd", continent:"Africa", direction:"West", capital:"Kinshasa"},
    { name:"Gabon", code:"ga", continent:"Africa", direction:"West", capital:"Libreville"},
    { name:"Equatorial-Guinea", code:"gq", continent:"Africa", direction:"West", capital:"Malabo"},
    { name:"Central African Republic", code:"cf", continent:"Africa", direction:"North", capital:"Bangui"},
    { name:"Sao Tome and Principe", code:"st", continent:"Africa", direction:"West", capital:"Sao Tome"},
    { name:"Angola", code:"ao", continent:"Africa", direction:"South", capital:"Luanda"},
    { name:"Zambia", code:"zm", continent:"Africa", direction:"South",capital:"Lusaka"},
    { name:"Zimbabwe", code:"zw", continent:"Africa", direction:"South", capital:"Harare"},
    { name:"Botswana", code:"bw", continent:"Africa", direction:"South", capital:"Gaborone"},
    { name:"Namibia", code:"na", continent:"Africa", direction:"South", capital:"Windhoek"},
    { name:"South Africa", code:"za", continent:"Africa", direction:"South", capital:"Pretoria"},
    { name:"Mozambique", code:"mz", continent:"Africa", direction:"South", capital:"Maputo"},
    { name:"Malawi", code:"mw", continent:"Africa", direction:"South", capital:"Lilongwe"},
    { name:"Lesotho", code:"ls", continent:"Africa", direction:"South", capital:"Maseru"},
    { name:"Eswatini", code:"sz", continent:"Africa", direction:"South", capital:"Mbabane"}
];

function showFlags() {
    const search = document.getElementById("search").value.toLowerCase();
    const continent = document.getElementById("continent").value;
    const letter = document.getElementById("alphabet").value;
    const direction = document.getElementById("direction").value;

    const filtered = flags.filter(f =>
        (f.name.toLowerCase().includes(search) || f.capital.toLowerCase().includes(search)) &&
        (continent === "all" || f.continent === continent) &&
        (letter === "all" || f.name.startsWith(letter)) &&
        (direction === "all" || f.direction === direction)
    );

document.getElementById("count").textContent = `Showing ${filtered.length} / ${flags.length} flags`;
document.getElementById("flag-grid").innerHTML = filtered.map(f => `
    <div class="flag-card">
       <img src="https://flagcdn.com/${f.code}.svg" class="flag-image" alt="${f.name} flag" loading="lazy">
       <div class="country-name">${f.name}</div>
       <div class="country-info">Capital: ${f.capital}<br>Continent: ${f.continent} . ${f.direction}</div>
    </div>
`).join("") || "<p style='text-align:center'>No flags found</p>";
}

document.getElementById("search").addEventListener("input", showFlags);
document.getElementById("continent").addEventListener("change", showFlags);
document.getElementById("alphabet").addEventListener("change", showFlags);
document.getElementById("direction").addEventListener("change", showFlags);

showFlags();