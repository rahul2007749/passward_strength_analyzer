const input=document.getElementById("password"),toggle=document.getElementById("toggle");
toggle.onclick=()=>{if(input.type==="password"){input.type="text";toggle.textContent="Hide"}else{input.type="password";toggle.textContent="Show"}};
function checkPassword(){
const p=input.value;if(!p){alert("Please enter a password.");return}
let score=0;
const c={length:p.length>=8,upper:/[A-Z]/.test(p),lower:/[a-z]/.test(p),number:/[0-9]/.test(p),special:/[^A-Za-z0-9]/.test(p)};
if(c.length)score+=25;if(c.upper)score+=15;if(c.lower)score+=15;if(c.number)score+=20;if(c.special)score+=25;
const common=["password","123456","12345678","qwerty","admin","admin123","password123"];
if(common.includes(p.toLowerCase()))score=Math.min(score,25);
let strength=score>=70?"STRONG":score>=40?"MEDIUM":"WEAK";
const result=document.getElementById("result");result.textContent="Password Strength: "+strength;
document.getElementById("score").textContent=`Score: ${score} / 100`;
document.getElementById("progress").style.width=score+"%";
result.style.color=strength==="STRONG"?"#51cf66":strength==="MEDIUM"?"#ffd166":"#ff6b6b";
document.getElementById("progress").style.background=strength==="STRONG"?"#22c55e":strength==="MEDIUM"?"#eab308":"#ef4444";
Object.keys(c).forEach(id=>{const e=document.getElementById(id),t=e.textContent.substring(2);e.textContent=(c[id]?"✓ ":"○ ")+t;e.style.color=c[id]?"#51cf66":"#ff8787"});
let s=[];if(!c.length)s.push("Use at least 8 characters.");if(!c.upper)s.push("Add an uppercase letter.");if(!c.lower)s.push("Add a lowercase letter.");if(!c.number)s.push("Add a number.");if(!c.special)s.push("Add a special character.");if(common.includes(p.toLowerCase()))s.push("Avoid common passwords.");
document.getElementById("suggestion").innerHTML=s.length?s.map(x=>"• "+x).join("<br>"):"✓ Good password pattern. Keep it unique.";
}
function clearAll(){input.value="";document.getElementById("result").textContent="Password Strength: —";document.getElementById("result").style.color="white";document.getElementById("score").textContent="Score: 0 / 100";document.getElementById("progress").style.width="0%";document.getElementById("suggestion").textContent="Enter a password to see suggestions.";["length","upper","lower","number","special"].forEach(id=>{const e=document.getElementById(id);e.textContent="○ "+e.textContent.substring(2);e.style.color="#cbd5e1"})}