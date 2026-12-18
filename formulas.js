// Physics formulas by branch. C = classical (Newton is drawn with these), M = modern (Einstein).
// Separate formulas with | and use ∣ for absolute value.
const F = String.raw`
#C Ancient and measurement
τ₁=τ₂ (lever)|F_b=ρVg|MA=load/effort|ρ=m/V|v=d/t|a=Δv/Δt
#C Kinematics and motion
v=u+at|s=ut+½at²|v²=u²+2as|sₙ=u+a(2n−1)/2|R=u²sin2θ/g|H=u²sin²θ/2g|T=2u sinθ/g|ω=dθ/dt|v=ωr|a_c=v²/r|T²∝a³|dA/dt=L/2m
#C Newton's laws and dynamics
ΣF=0 ⇒ v=const|F=ma|F=dp/dt|F₁₂=−F₂₁|p=mv|J=∫F dt|f=μN|W=∫F·dr|KE=½mv²|U=mgh|P=F·v|E=K+U|m₁u₁+m₂u₂=m₁v₁+m₂v₂|e=(v₂−v₁)/(u₁−u₂)|m dv/dt=−v_ex dm/dt
#C Gravitation
F=Gm₁m₂/r²|g=GM/r²|U=−GMm/r|vₑ=√(2GM/R)|v₀=√(GM/r)|T²=4π²a³/GM|∇²Φ=4πGρ
#C Rotation
τ=r×F|τ=Iα|L=Iω|L=r×p|K=½Iω²|I=Σmr²|I=I_cm+Md²|F_cor=−2mΩ×v|Ω_p=τ/L
#C Oscillations and waves
F=−kx|ω=√(k/m)|T=2π√(l/g)|x=A cos(ωt+φ)|ẍ+2γẋ+ω₀²x=0|v=fλ|∂²y/∂t²=v²∂²y/∂x²|v=√(T/μ)|v=√(γP/ρ)|f′=f(v±v_o)/(v∓v_s)|β=10log(I/I₀)|f_beat=∣f₁−f₂∣
#C Analytical mechanics
S=∫L dt|δS=0|L=T−V|d/dt(∂L/∂q̇)−∂L/∂q=0|H=pq̇−L|q̇=∂H/∂p|ṗ=−∂H/∂q|df/dt={f,H}+∂f/∂t
#C Elasticity and fluids
σ=Eε|P=hρg|F₁/A₁=F₂/A₂|A₁v₁=A₂v₂|P+½ρv²+ρgh=const|F=6πηrv|Re=ρvL/η|Q=πr⁴ΔP/8ηL|ρ(∂v/∂t+v·∇v)=−∇p+μ∇²v+f|∂ρ/∂t+∇·(ρv)=0|h=2T cosθ/ρgr|ΔP=2T/r
#C Heat and thermodynamics
PV=nRT|ΔU=Q−W|dS=δQ_rev/T|ΔS≥0|η=1−T_c/T_h|PVᵞ=const|Cp−Cv=R|G=H−TS|F=U−TS|H=U+PV|Q=mcΔT|q=−k∇T|∂T/∂t=α∇²T|P=σεAT⁴|λ_max T=b|(P+a/V²)(V−b)=RT|dP/dT=L/TΔV
#C Statistical mechanics
S=k ln W|Z=Σe^(−E/kT)|⟨E⟩=3/2 kT|P(E)∝e^(−E/kT)|v_rms=√(3RT/M)|f_BE=1/(e^((E−μ)/kT)−1)|f_FD=1/(e^((E−μ)/kT)+1)|F=−kT ln Z
#C Optics
n=c/v|n₁sinθ₁=n₂sinθ₂|1/f=1/v+1/u|1/f=(n−1)(1/R₁−1/R₂)|d sinθ=nλ|β=λD/d|a sinθ=mλ|I=I₀cos²θ|tanθ_B=n|θ=1.22λ/D
#C Electricity and magnetism
F=kq₁q₂/r²|E=F/q|V=IR|P=VI|C=Q/V|U=½CV²|J=σE|ΣI=0|ΣV=0|dB=μ₀I dl×r̂/4πr²|F=q(E+v×B)|ε=−dΦ/dt|∇·E=ρ/ε₀|∇·B=0|∇×E=−∂B/∂t|∇×B=μ₀J+μ₀ε₀∂E/∂t|c=1/√(μ₀ε₀)|S=E×B/μ₀|Z=√(R²+(X_L−X_C)²)|ω₀=1/√(LC)|∂ρ/∂t+∇·J=0
#M Special relativity
γ=1/√(1−v²/c²)|t′=γ(t−vx/c²)|x′=γ(x−vt)|Δt=γΔτ|L=L₀/γ|E=mc²|E²=(pc)²+(mc²)²|p=γmv|u=(u′+v)/(1+u′v/c²)|ds²=−c²dt²+dx²+dy²+dz²|∂_μF^μν=μ₀J^ν
#M General relativity and cosmology
G_μν+Λg_μν=8πGT_μν/c⁴|d²x^μ/dτ²+Γ^μ_αβ u^α u^β=0|r_s=2GM/c²|δθ=4GM/c²b|h=4Gm/c²r|(ȧ/a)²=8πGρ/3−kc²/a²+Λc²/3|ä/a=−4πG(ρ+3p/c²)/3+Λc²/3|v=H₀d|1+z=a₀/a|P_GW=32G⁴(m₁m₂)²(m₁+m₂)/5c⁵r⁵
#M Black holes and astrophysics
T_H=ℏc³/8πGMk|S_BH=kc³A/4Gℏ|M_Ch≈1.4M☉|L=4πR²σT⁴|dP/dr=−GM(r)ρ/r²|N=R*·f_p·n_e·f_l·f_i·f_c·L
#M Quantum mechanics
E=hf|λ=h/p|K_max=hf−Φ|iℏ∂ψ/∂t=Ĥψ|Ĥψ=Eψ|P=∣ψ∣²|Δx·Δp≥ℏ/2|ΔE·Δt≥ℏ/2|[x̂,p̂]=iℏ|⟨A⟩=⟨ψ∣Â∣ψ⟩|Eₙ=n²h²/8mL²|Eₙ=(n+½)ℏω|Eₙ=−13.6/n² eV|Δλ=h(1−cosθ)/mc|T≈e^(−2κL)|S≤2 (Bell)|dρ/dt=−i[H,ρ]/ℏ|ψ(x+a)=e^(ika)ψ(x)
#M Quantum fields and particles
(iγ^μ∂_μ−m)ψ=0|(□+m²)φ=0|ℒ=−¼F_μνF^μν+ψ̄(iD̸−m)ψ|F^a_μν=∂_μA^a_ν−∂_νA^a_μ+gf^abc A^b_μA^c_ν|D_μF^μν=J^ν|V(φ)=−μ²φ²+λφ⁴|m_W=gv/2|K=∫Dx e^(iS/ℏ)|α=e²/4πε₀ℏc|sin²θ_W≈0.23|∂_μj^μ=0 (Noether)
#M Nuclear physics
N=N₀e^(−λt)|T½=ln2/λ|A=λN|Q=Δm c²|R=R₀A^(1/3)|B=a_vA−a_sA^(2/3)−a_cZ²/A^(1/3)|nτT>3×10²¹
#M Condensed matter and modern devices
E_F=ℏ²(3π²n)^(2/3)/2m|np=nᵢ²|I=I₀(e^(qV/kT)−1)|R_H=1/nq|∇²B=B/λ_L²|Φ₀=h/2e|Δ≈1.76kT_c|I=I_c sinφ|R_xy=h/νe²|2d sinθ=nλ
#M Chaos, information and recent
ẋ=σ(y−x)|ẏ=x(ρ−z)−y|ż=xy−βz|xₙ₊₁=rxₙ(1−xₙ)|H=−Σp log p|E≥kT ln2|S=−k Tr(ρ ln ρ)|∂h/∂t=ν∇²h+λ(∇h)²/2+η|S_A=Area(γ_A)/4Gℏ
`;
