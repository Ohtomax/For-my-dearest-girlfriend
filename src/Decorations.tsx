import sky from './moon.jpg'
import mail from './mail.svg'

export function Decorations() {
  return <div className="desk" aria-hidden="true">
    <div className="snapshot"><img src={sky} alt=""/>to the moon ♡</div>
    <img className="envelope" src={mail} alt=""/>
    <svg className="plane" viewBox="0 0 245 170">
      <path d="M4 158C92 172 140 100 100 98S85 181 189 60" strokeDasharray="5 8"/>
      <path d="M150 47 236 9 205 92 185 61Z" fill="#fffaf0"/>
      <path d="M185 61 236 9 174 56 172 82 188 67" fill="#ffc0c2"/>
    </svg>
    <svg className="flowers" viewBox="0 0 180 223">
      <g stroke="#638569" strokeWidth="3" fill="#a7bd86">
        <path d="M94 213Q86 147 64 51M105 209Q87 137 129 91M87 205Q70 129 26 115" fill="none"/>
        <path d="M85 170Q34 140 39 69Q66 97 85 170M89 163Q86 87 106 52Q111 114 89 163M96 173Q152 158 156 104Q123 121 96 173"/>
      </g>
      {['translate(57 44) rotate(-13)','translate(136 79) rotate(19)','translate(25 111) rotate(-32) scale(.81)'].map((t,i) =>
        <g key={t} transform={t} fill={i===1?'#ffb1ac':'#f1899c'} stroke="#b54865" strokeWidth="2.6">
          <path d="M-22-15Q-5-53 19-19L11 16H-16Z"/>
          <path d="M1 30Q-35 26-26-28Q7-17 11 20Z"/>
          <path d="M0 30Q34 30 26-28Q-12-15-13 26Z" fill={i===1?'#ffcdc5':'#ffa7b2'}/>
        </g>)}
      <path d="M90 171C17 127 43 210 90 171S159 203 90 171M90 171Q60 186 67 216M90 171Q131 185 124 212" stroke="#bf4864" strokeWidth="6"/>
    </svg>
    {['♡','✦','♡','✧','✦','♡','✦','♡'].map((s, i) => <i key={i}>{s}</i>)}
  </div>
}
