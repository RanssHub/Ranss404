// ====== TAMBAH DATA BARU DI SINI (cukup tambah baris baru) ======
// Id Model: {id:"ID ANGKA", name:"Nama", desc:"Deskripsi singkat"}
const MODELS=[
{id:"113953386246896",name:"Ipad bisa download Roblox",desc:"Ganti dengan id model kamu"},
{id:"126978586208338",name:"Fishing Kit Free",desc:"Tambah baris baru di bawahnya"},
];
// Script: {t:"Judul", d:"Deskripsi", s:`isi script`}
const SCRIPTS=[
{t:"Hello World",d:"Script dasar untuk mencetak teks di Output.",s:`print("Hello World!")`},
{t:"Part Berubah Warna",d:"Part berganti warna acak saat disentuh.",s:`local part = script.Parent
part.Touched:Connect(function()
	part.Color = Color3.fromRGB(math.random(0,255), math.random(0,255), math.random(0,255))
end)`},
];
// Rbxm/Rbxl: {t:"Judul", d:"Deskripsi", file:"files/NamaFile.rbxm"}  (taruh file di folder "files")
const FILES=[
{t:"Contoh Model",d:"Taruh file .rbxm kamu di folder files lalu isi path-nya.",file:"files/contoh.rbxm"},
{t:"Contoh Place",d:"File .rbxl lengkap untuk dibuka di Studio.",file:"files/contoh.rbxl"},
];
