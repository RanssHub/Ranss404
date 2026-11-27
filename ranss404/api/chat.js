const SYSTEM=`Kamu asisten AI di website Ranss404. Jawab ramah, ringkas, dan pakai bahasa yang dipakai pengguna. Kamu TIDAK boleh menulis, membuat, memperbaiki, atau menjelaskan kode/script/program dalam bahasa pemrograman apa pun (HTML, CSS, JavaScript, Python, bash, SQL, dll). Jika diminta, tolak dengan sopan dan tawarkan bantuan lain seperti penjelasan konsep umum, ide, atau tulisan biasa.`;
module.exports=async(req,res)=>{
  if(req.method!=="POST")return res.status(405).json({error:"Method not allowed"});
  try{
    const token=(req.headers.authorization||"").replace("Bearer ","");
    const v=await fetch("https://identitytoolkit.googleapis.com/v1/accounts:lookup?key="+process.env.FIREBASE_API_KEY,
      {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:token})});
    if(!v.ok)return res.status(401).json({error:"Belum login"});
    let m=(req.body&&req.body.messages)||[];
    if(!Array.isArray(m)||!m.length)return res.status(400).json({error:"Pesan kosong"});
    m=m.slice(-20).map(x=>({role:x.role==="assistant"?"assistant":"user",content:String(x.content).slice(0,4000)}));
    while(m.length&&m[0].role!=="user")m.shift();
    const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",
      headers:{"content-type":"application/json","x-api-key":process.env.ANTHROPIC_API_KEY,"anthropic-version":"2023-06-01"},
      body:JSON.stringify({model:"claude-sonnet-5-5",max_tokens:800,system:SYSTEM,messages:m})});
    const d=await r.json();
    if(!r.ok)return res.status(502).json({error:(d.error&&d.error.message)||"AI error"});
    res.json({reply:d.content.filter(b=>b.type==="text").map(b=>b.text).join("\n")});
  }catch(e){res.status(500).json({error:"Server error"})}
};
