import type { GalaxyContent } from '../data/types'

const t = String.raw

export default {
  qubits: {
    hook: t`Writing down the state of 50 qubits takes about a million billion complex numbers, yet reading those qubits out gives you just 50 bits.`,
    summary: t`A qubit is any quantum system with two usable states, called $|0\rangle$ and $|1\rangle$. Its state is a combination $\alpha|0\rangle+\beta|1\rangle$ with complex amplitudes, and apart from an unobservable overall phase that amounts to a point on a sphere, the Bloch sphere. The poles are the two classical values, and every other point is a superposition. Measuring returns one bit and leaves the qubit at a pole, so the sphere's rich interior life has to be used before you look.`,
    concepts: [
      { title: 'Two angles', body: t`The polar angle $\theta$ sets the odds of 0 and 1; the angle $\phi$ round the equator is the relative phase. States on the equator all give 50:50 when measured in the 0/1 basis, but they are different states.` },
      { title: 'Opposite is orthogonal', body: t`Points at opposite ends of a diameter are the states that can be told apart perfectly. Hence the half angles in the formula: 180° on the sphere is a right angle in the state space.` },
      { title: 'Choice of measurement', body: t`You can measure along any diameter. $|+\rangle$ and $|-\rangle$ look identical along $z$ and give certain, opposite answers along $x$. Asking the right question is half of quantum computing.` },
      { title: 'No cloning', body: t`No device can copy an unknown qubit. Copying would let you distinguish non-orthogonal states, and it conflicts with the linearity of quantum mechanics.` },
      { title: 'Many qubits', body: t`The state of $n$ qubits needs $2^n$ amplitudes, because all joint combinations can be superposed. Most such states are entangled and cannot be drawn as $n$ separate spheres.` },
    ],
    equations: [
      { tex: t`|\psi\rangle = \cos\frac\theta2\,|0\rangle+e^{i\phi}\sin\frac\theta2\,|1\rangle`, label: 'Any pure state of one qubit is a point on the Bloch sphere', vars: t`$\theta$: angle from the north pole, 0 to $\pi$; $\phi$: longitude, 0 to $2\pi$` },
      { tex: t`P(0) = \cos^2\frac\theta2 = \frac{1+\cos\theta}{2}, \qquad P(1)=\sin^2\frac\theta2`, label: 'Odds of each result when measuring in the 0/1 basis', vars: t`$P$: probability; only the height above the equator matters` },
      { tex: t`|\pm\rangle = \frac{|0\rangle\pm|1\rangle}{\sqrt2}`, label: 'The two states on the x axis: same odds, opposite phase', vars: t`$|+\rangle$ at $\phi=0$, $|-\rangle$ at $\phi=\pi$, both with $\theta=\pi/2$` },
    ],
    misconception: t`Two continuous angles might suggest that a qubit stores unlimited information. It takes that much to describe one, but a measurement yields a single bit. Holevo proved in 1973 that no clever scheme can extract more than one classical bit from a lone qubit.`,
    quiz: [
      {
        q: t`A source emits either $|+\rangle$ or $|-\rangle$. How can you tell which, with a single qubit in hand?`,
        choices: [t`Measure in the 0/1 basis`, t`Measure in the $+/-$ basis`, t`Measure in the 0/1 basis many times over on the same qubit`, t`It is impossible, because they differ only by a phase`],
        answer: 1,
        why: t`The states are orthogonal, so the measurement along $x$ separates them with certainty. In the 0/1 basis both give 50:50, and repeating it on one qubit only confirms the first result. A relative phase is observable; an overall one is not.`,
      },
      {
        q: t`A qubit is in the state $\tfrac{\sqrt3}{2}|0\rangle+\tfrac12|1\rangle$. How far is it from the north pole of the Bloch sphere?`,
        choices: [t`30°`, t`45°`, t`90°`, t`60°`],
        answer: 3,
        why: t`$\cos(\theta/2)=\sqrt3/2$ gives $\theta/2=30°$, so $\theta=60°$. Check: $P(0)=(1+\cos60°)/2=0.75$, which equals $(\sqrt3/2)^2$.`,
      },
      {
        q: t`How many complex amplitudes describe a general state of 10 qubits?`,
        choices: [t`1024`, t`20`, t`10`, t`100`],
        answer: 0,
        why: t`One for every 10-bit string: $2^{10}$. Twenty is what you would need if each qubit had its own separate state, that is, with no entanglement.`,
      },
    ],
    leadsTo: t`Gates are rotations of this sphere, and circuits combine them. Points inside the sphere, met under decoherence, describe qubits about which something has been lost.`,
  },

  'gates-circuits': {
    hook: t`A quantum program is nothing more than a short list of rotations, plus one gate that lets two qubits affect each other.`,
    summary: t`A quantum gate is a unitary operation: it preserves total probability and can always be undone. On one qubit it is a rotation of the Bloch sphere; to do anything classical physics could not easily imitate, you also need a gate that acts on two qubits together, such as the controlled-NOT. Those two kinds suffice to build any quantum computation. A circuit diagram is read left to right in time, with one line for each qubit and measurements at the end.`,
    concepts: [
      { title: 'Pauli and Hadamard gates', body: t`X swaps $|0\rangle$ and $|1\rangle$. Z flips the sign of $|1\rangle$. H turns the poles into points on the equator and back, creating superposition or turning a phase difference into a visible one.` },
      { title: 'Controlled-NOT', body: t`CNOT flips the target if the control is 1. With the control in a superposition, the two qubits end up entangled: H followed by CNOT turns $|00\rangle$ into $(|00\rangle+|11\rangle)/\sqrt2$.` },
      { title: 'Always reversible', body: t`Every gate has an inverse, so nothing is erased along the way. An ordinary AND gate, with two inputs and one output, has to be rebuilt with an extra qubit to hold the answer.` },
      { title: 'Universal sets', body: t`H, T and CNOT can approximate any circuit as closely as you like, and the number of gates needed grows only slowly with the accuracy demanded.` },
      { title: 'Not all gates are equal', body: t`A circuit made only of H, CNOT and the phase gate S, however entangling, can be simulated efficiently on a laptop (Gottesman and Knill). The T gate is what takes you beyond, and it is the costly one to protect from errors.` },
      { title: 'Interference is the point', body: t`Two Hadamards in a row return $|0\rangle$ to $|0\rangle$: the two paths to $|1\rangle$ cancel. Algorithms arrange such cancellation for wrong answers.` },
    ],
    equations: [
      { tex: t`H=\frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}, \quad X=\begin{pmatrix}0&1\\1&0\end{pmatrix}, \quad Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix}, \quad T=\begin{pmatrix}1&0\\0&e^{i\pi/4}\end{pmatrix}`, label: 'Common one-qubit gates', vars: t`Acting on the column vector $(\alpha,\beta)$ for $\alpha|0\rangle+\beta|1\rangle$` },
      { tex: t`\mathrm{CNOT}\,|c\rangle|x\rangle = |c\rangle|x\oplus c\rangle`, label: 'The controlled-NOT on basis states; superpositions follow by linearity', vars: t`$c$: control bit; $x$: target bit; $\oplus$: addition modulo 2` },
      { tex: t`HZH = X, \qquad HXH=Z`, label: 'Hadamard exchanges bit flips and phase flips', vars: t`Products are matrix products; the rightmost gate acts first` },
    ],
    misconception: t`CNOT looks like a copier: control 1, target 0 becomes 1 and 1. It copies only the basis states. Give it a superposition as control and you get an entangled pair, not two independent copies, just as the no-cloning theorem requires.`,
    quiz: [
      {
        q: t`A qubit starts in $|0\rangle$, passes through two Hadamard gates one after the other and is measured. What do you get?`,
        choices: [t`0 or 1 with equal chance`, t`Always 1`, t`Always 0`, t`0 three times out of four`],
        answer: 2,
        why: t`$H^2=1$. After the first gate the qubit is in a superposition, not at random in 0 or 1, so the second can undo it exactly. If you measured in between, the final result would indeed be 50:50.`,
      },
      {
        q: t`The control is in $(|0\rangle+|1\rangle)/\sqrt2$ and the target in $|0\rangle$. What state follows a CNOT?`,
        choices: [t`$(|00\rangle+|11\rangle)/\sqrt2$`, t`$(|0\rangle+|1\rangle)(|0\rangle+|1\rangle)/2$`, t`$(|01\rangle+|10\rangle)/\sqrt2$`, t`$|00\rangle$ or $|11\rangle$, one of the two at random`],
        answer: 0,
        why: t`Apply the rule to each term: $|00\rangle\to|00\rangle$ and $|10\rangle\to|11\rangle$. The second option would be two copies of the control state. The last describes a random mixture, which behaves differently when measured in the $+/-$ basis.`,
      },
      {
        q: t`Put the control in $|+\rangle$ and the target in $|-\rangle$, then apply CNOT. What is the result?`,
        choices: [t`Nothing changes`, t`The target becomes $|+\rangle$`, t`The two qubits become entangled`, t`The control becomes $|-\rangle$`],
        answer: 3,
        why: t`Flipping $|-\rangle$ multiplies it by $-1$. That sign attaches to the part of the state with control 1, turning $|0\rangle+|1\rangle$ into $|0\rangle-|1\rangle$. This "phase kickback" is the working part of most quantum algorithms.`,
      },
    ],
    leadsTo: t`Circuits built from these gates teleport states, search and factor. How precisely real devices can carry them out is the subject of hardware and error correction.`,
  },

  teleportation: {
    hook: t`You can move a qubit's state across a continent without the qubit, or any trace of what state it was in, travelling between the two places.`,
    summary: t`Once two people share an entangled pair, it becomes something they can spend. Alice can transfer an unknown qubit state to Bob by making a joint measurement on her two qubits and telling him the result, two ordinary bits. He applies one of four simple gates and has the state, while Alice's original is gone and the entangled pair is used up. Because the bits must travel normally, nothing outruns light.`,
    concepts: [
      { title: 'Bell pairs', body: t`$(|00\rangle+|11\rangle)/\sqrt2$ is one unit of entanglement, an "ebit". Four such states form a basis for two qubits, and a measurement in that basis asks how the qubits are related, not what each one is.` },
      { title: 'The protocol', body: t`Alice's Bell measurement has four equally likely results. Each leaves Bob's qubit in Alice's original state up to a known X, Z, both or neither. Her two bits tell him which to undo.` },
      { title: 'Superdense coding', body: t`The reverse trade: with a shared pair, Alice sends Bob two classical bits by transmitting a single qubit. One qubit alone could carry only one.` },
      { title: 'Entanglement swapping', body: t`Teleport one half of an entangled pair and two particles that never met become entangled. Quantum repeaters for long-distance networks are based on this.` },
      { title: 'Monogamy', body: t`If two qubits are maximally entangled, neither can be entangled with anything else. An eavesdropper cannot share in the correlations without weakening them.` },
      { title: 'Measuring entanglement', body: t`For a pure state, entanglement is the entropy of one half on its own: 0 for a product state, 1 bit for a Bell pair. Mixed states are harder, and several different measures are in use.` },
    ],
    equations: [
      { tex: t`|\psi\rangle|\Phi^+\rangle = \tfrac12\left[|\Phi^+\rangle|\psi\rangle+|\Phi^-\rangle Z|\psi\rangle+|\Psi^+\rangle X|\psi\rangle+|\Psi^-\rangle XZ|\psi\rangle\right]`, label: 'The identity behind teleportation: regroup the three qubits as (Alice, Alice)(Bob)', vars: t`$|\Phi^\pm\rangle=(|00\rangle\pm|11\rangle)/\sqrt2$, $|\Psi^\pm\rangle=(|01\rangle\pm|10\rangle)/\sqrt2$; $X,Z$: Pauli gates on Bob's qubit` },
      { tex: t`S(\rho_A) = -\mathrm{Tr}\,(\rho_A\log_2\rho_A)`, label: 'Entanglement entropy of a pure state of A and B', vars: t`$\rho_A$: density matrix of A alone; $S$ in bits, from 0 to the number of qubits in A` },
      { tex: t`1\ \text{ebit}+2\ \text{bits} \to 1\ \text{qubit}, \qquad 1\ \text{ebit}+1\ \text{qubit}\to2\ \text{bits}`, label: 'Exchange rates: teleportation and superdense coding', vars: t`Quantities on the left are used up to send what is on the right` },
    ],
    misconception: t`Teleportation moves no matter and beats no speed limit. Until Alice's two bits arrive, Bob's qubit is, as far as he can tell, completely random. Nor does it copy anything: the original is necessarily destroyed by Alice's measurement.`,
    quiz: [
      {
        q: t`Alice has made her Bell measurement but her message has not reached Bob. What does he find if he measures his qubit, over many repetitions?`,
        choices: [t`Alice's state, most of the time`, t`Alice's state, but upside down`, t`0 and 1 equally often, in any basis`, t`Always 0, until the message arrives`],
        answer: 2,
        why: t`Averaged over the four equally likely corrections, his qubit is completely mixed. If it were otherwise, Alice could signal faster than light.`,
      },
      {
        q: t`Alice wants to teleport 5 qubits to Bob. What must they use up?`,
        choices: [t`5 Bell pairs and 10 classical bits`, t`5 Bell pairs and no communication`, t`10 Bell pairs and 5 classical bits`, t`1 Bell pair and 10 classical bits`],
        answer: 0,
        why: t`Each qubit takes one Bell pair and two bits. A pair cannot be used again, because the Bell measurement destroys its entanglement with Bob's side.`,
      },
      {
        q: t`After a successful teleportation, what is left at Alice's end of the state she sent?`,
        choices: [t`An exact copy of it`, t`A copy with small random errors`, t`Its complex conjugate`, t`Nothing that depends on what it was`],
        answer: 3,
        why: t`All four results are equally likely whatever the state was, so she learns nothing about it. If a copy did remain, the protocol would violate no-cloning.`,
      },
    ],
    leadsTo: t`Teleportation links quantum processors and lets error-corrected machines perform difficult gates. How entanglement with the surroundings spoils things is the subject of decoherence.`,
  },

  decoherence: {
    hook: t`Superpositions of everyday objects are never seen, because air molecules and light "notice" where a thing is in far less time than you could.`,
    summary: t`A state vector describes a system you know everything about. When a qubit is noisy, or entangled with something you cannot access, you need a density matrix, which handles ordinary uncertainty and quantum superposition together. If a system becomes entangled with its environment, the phase relations inside the system become unobservable: a superposition turns, for all practical purposes, into a mixture. This is decoherence, and it is the main obstacle to building quantum computers.`,
    concepts: [
      { title: 'Density matrix', body: t`Diagonal entries are probabilities; off-diagonal ones, called coherences, record the phase relations. An equal superposition and a coin flip between 0 and 1 have the same diagonal and differ off it.` },
      { title: 'Inside the Bloch sphere', body: t`Pure states lie on the surface, mixed ones inside. The centre is the completely mixed state, which gives 50:50 whatever you measure.` },
      { title: 'Half of an entangled pair', body: t`Take one qubit of a Bell pair and ignore the other. Its density matrix sits at the centre of the sphere: the pair is in a perfectly known state, while each part alone is as random as possible.` },
      { title: 'T1 and T2', body: t`$T_1$ is the time to lose energy and drop from 1 to 0. $T_2$ is the time to lose phase. Energy loss also ruins phase, so $T_2$ can be at most $2T_1$, and it is often shorter.` },
      { title: 'Preferred states', body: t`The environment does not treat all states alike. It usually "monitors" position, so states of definite place survive while superpositions of different places are quickly spoiled.` },
      { title: 'What it does not explain', body: t`Decoherence shows why interference disappears and which alternatives remain. Why one of those alternatives is the one you experience is a further question, on which interpretations of quantum mechanics still disagree.` },
    ],
    equations: [
      { tex: t`\rho = \sum_ip_i|\psi_i\rangle\langle\psi_i|, \qquad \langle A\rangle=\mathrm{Tr}(\rho\hat A), \qquad \mathrm{Tr}\,\rho=1`, label: 'The density matrix and how to get averages from it', vars: t`$p_i$: probability that the state $|\psi_i\rangle$ was prepared; $\hat A$: observable; Tr: sum of the diagonal elements` },
      { tex: t`\tfrac12 \le \mathrm{Tr}\,\rho^2 = \tfrac12\left(1+|\mathbf r|^2\right) \le 1`, label: 'Purity of a qubit: 1 for a pure state, 1/2 for a completely mixed one', vars: t`$\mathbf r$: Bloch vector, of length 0 to 1` },
      { tex: t`\rho_{01}(t) = \rho_{01}(0)\,e^{-t/T_2}, \qquad \frac{1}{T_2}=\frac{1}{2T_1}+\frac{1}{T_\phi}`, label: 'Coherence decays through energy loss and pure dephasing', vars: t`$\rho_{01}$: off-diagonal element (in the frame rotating with the qubit); $T_1,T_2,T_\phi$: times (s) for energy relaxation, total and pure dephasing` },
    ],
    misconception: t`Decoherence does not need the system to be jostled or to lose energy. If anything in the surroundings ends up in a different state depending on whether the qubit was 0 or 1, the phase is spoiled, even though the qubit's 0 and 1 populations never change.`,
    quiz: [
      {
        q: t`One box emits qubits in the state $|+\rangle$; another emits $|0\rangle$ or $|1\rangle$ at random. How can you tell the boxes apart?`,
        choices: [t`Count 0s and 1s in many measurements`, t`You cannot; they are the same thing described in two ways`, t`Measure many of them in the $+/-$ basis`, t`Measure each qubit twice in the 0/1 basis`],
        answer: 2,
        why: t`The first box always gives $+$; the second gives $+$ and $-$ equally. In the 0/1 basis both are 50:50, because that measurement sees only the diagonal of the density matrix.`,
      },
      {
        q: t`A qubit has $T_1=50$ microseconds. What can you say about its $T_2$?`,
        choices: [t`It is exactly 50 microseconds`, t`It is at most 100 microseconds`, t`It is at least 100 microseconds`, t`Nothing, because the two are unrelated`],
        answer: 1,
        why: t`With no pure dephasing, $1/T_2=1/2T_1$ gives 100 microseconds. Any additional phase noise makes it shorter.`,
      },
      {
        q: t`Two qubits are in the state $(|00\rangle+|11\rangle)/\sqrt2$. What is the purity $\mathrm{Tr}\,\rho^2$ of the first qubit alone?`,
        choices: [t`$\tfrac12$`, t`$1$`, t`$\tfrac14$`, t`$0$`],
        answer: 0,
        why: t`Alone it is described by $\rho=\mathrm{diag}(\tfrac12,\tfrac12)$, so $\rho^2$ has trace $\tfrac14+\tfrac14$. The value 1 belongs to the pair as a whole. The purity of one qubit cannot be below $\tfrac12$.`,
      },
    ],
    leadsTo: t`Error correction fights decoherence by spreading information across many qubits. Hardware design is largely the art of controlling a qubit while hiding it from everything else, and sensors turn the same sensitivity into a virtue.`,
  },

  algorithms: {
    hook: t`A large enough quantum computer could break the encryption that protects much of today's internet traffic, which is why the codes are already being replaced.`,
    summary: t`Quantum algorithms do not simply run faster; for certain problems they use interference to make wrong answers cancel and right ones build up. Shor's algorithm finds the period of a function and so factors large numbers exponentially faster than any classical method we know. Grover's searches an unsorted list in about the square root of the usual number of steps. For many everyday tasks no useful speed-up is known, and simulating quantum matter may turn out to be the most valuable application.`,
    concepts: [
      { title: 'Parallel, then interfere', body: t`One application of a gate circuit to a superposition evaluates a function on every input. Reading out gives only one random result, so the algorithm must first arrange for the amplitudes to interfere usefully.` },
      { title: 'Quantum Fourier transform', body: t`Applied to the amplitudes, it turns a repeating pattern into sharp peaks at the frequencies of the repetition. It takes about $n^2$ gates on $n$ qubits, but you can only sample the result, not read it all.` },
      { title: `Shor's algorithm`, body: t`Factoring $N$ reduces to finding the period of $a^x \bmod N$, and the Fourier transform finds periods. Published estimates for breaking a 2048-bit RSA key have fallen from 20 million noisy qubits (2019) to under a million (2025) and, in a 2026 proposal using denser error-correcting codes, under 100,000. These are designs on paper, and no machine can yet run them.` },
      { title: `Grover's search`, body: t`Each step rotates the state a little towards the marked item. After about $\tfrac\pi4\sqrt N$ steps it is nearly there. It has been proved that no quantum algorithm can do better for a search without structure.` },
      { title: 'Simulating nature', body: t`Feynman's original suggestion in 1981: let one quantum system imitate another. Chemistry and materials problems with strongly interacting electrons are natural targets.` },
      { title: 'What is and is not proved', body: t`Quantum computers are widely believed, not proved, to beat all classical algorithms at factoring. They are not expected to solve the hardest (NP-complete) problems efficiently.` },
    ],
    equations: [
      { tex: t`|x\rangle \to \frac{1}{\sqrt N}\sum_{y=0}^{N-1}e^{2\pi ixy/N}\,|y\rangle`, label: 'The quantum Fourier transform', vars: t`$N=2^n$ for $n$ qubits; $x,y$: integers from 0 to $N-1$` },
      { tex: t`k \approx \frac\pi4\sqrt{\frac NM}`, label: t`Grover iterations needed when $M\ll N$ of the items are marked`, vars: t`$N$: number of items; $k$: number of calls to the checking routine` },
      { tex: t`a^r \equiv 1 \pmod N \;\Rightarrow\; \gcd\left(a^{r/2}\pm1,\,N\right)`, label: 'From a period to factors, if r is even and the result is not trivial', vars: t`$N$: number to factor; $a$: random integer with no factor in common with $N$; $r$: smallest period` },
    ],
    misconception: t`A quantum computer does not "try all the answers at once" and hand you the right one. Measuring a plain superposition of all answers gives a random one, no better than guessing. All the skill lies in the interference, and it is known how to do that only for some problems.`,
    quiz: [
      {
        q: t`One item in a list of a million is marked. About how many checks does Grover's algorithm need?`,
        choices: [t`1`, t`20`, t`500,000`, t`800`],
        answer: 3,
        why: t`$\tfrac\pi4\sqrt{10^6}\approx785$. A classical search needs half a million on average. The figure 20, or $\log_2 10^6$, is for a sorted list, where the structure helps.`,
      },
      {
        q: t`What happens if you run Grover's algorithm for twice the best number of steps?`,
        choices: [t`The chance of success drops back to almost zero`, t`The success rate gets closer to 100%`, t`Nothing, since the answer has been found`, t`It finds a second marked item`],
        answer: 0,
        why: t`Each step is a rotation by a fixed angle. The best number brings the state to the target at 90°; twice as many carries it on to 180°, away again. You must know when to stop.`,
      },
      {
        q: t`For which task is a quantum computer expected to give an exponential advantage?`,
        choices: [t`Sorting a long list of names`, t`Following a molecule's electrons in time`, t`Finding one word in a long unindexed document`, t`Adding up a column of numbers`],
        answer: 1,
        why: t`The electrons' state needs exponentially many numbers classically, but only about as many qubits as there are orbitals (counting spin). Unstructured search gains a square root at best, and sorting and adding gain nothing significant.`,
      },
    ],
    leadsTo: t`Running these algorithms at useful size takes error correction, since they need billions of operations. Encryption designed to withstand them, based on other mathematical problems, was standardized in 2024.`,
  },

  'error-correction': {
    hook: t`Useful quantum algorithms need billions of steps, and a good two-qubit gate today still fails about once in a thousand tries.`,
    summary: t`Classical computers protect a bit by copying it; quantum information cannot be copied, but it can be spread over several entangled qubits so that no single one holds it. Special measurements then reveal which error happened without revealing the stored state. If the physical error rate is below a threshold, making the code bigger suppresses the logical error rate exponentially. The price is large: perhaps hundreds or thousands of physical qubits for each good logical one in the surface code, though newer codes promise fewer.`,
    concepts: [
      { title: 'Two kinds of flip', body: t`A qubit can suffer a bit flip (X), a phase flip (Z) or both. A code that handles these also handles every small continuous error, because measuring the syndrome forces the error to be one of them or none.` },
      { title: 'Syndromes', body: t`Ask "are qubits 1 and 2 equal?" and not "what is qubit 1?". The answers locate the fault while saying nothing about the logical state, so the superposition survives.` },
      { title: 'Code distance', body: t`The distance $d$ is the smallest number of single-qubit errors that can turn one valid state into another unnoticed. A code of distance $d$ corrects up to $(d-1)/2$ errors, rounded down.` },
      { title: 'The surface code', body: t`Qubits on a flat grid check only their neighbours, which suits real chips. It tolerates error rates of up to about 1% per operation. Distance 7 uses 97 physical qubits for one logical qubit.` },
      { title: 'Below threshold', body: t`In 2024 a Google team showed a logical error rate that halved each time they enlarged the surface code, from distance 3 to 5 to 7. That is storage only; long computations are still to come.` },
      { title: 'The costly gate', body: t`No code can perform a full set of gates in the simplest fault-tolerant way (Eastin and Knill). In the surface code, T gates are made by preparing and purifying special "magic" states.` },
    ],
    equations: [
      { tex: t`|0\rangle_L=|000\rangle, \quad |1\rangle_L=|111\rangle, \qquad \text{measure } Z_1Z_2 \text{ and } Z_2Z_3`, label: 'The three-qubit code: two parity checks find any single bit flip', vars: t`$Z_iZ_j=+1$ if qubits $i$ and $j$ agree, $-1$ if they differ; phase flips are not corrected by this code` },
      { tex: t`p_L \approx 3p^2-2p^3`, label: 'Chance that majority voting over three qubits fails', vars: t`$p$: probability of an independent flip on each qubit; $p_L$: logical error; better than no code when $p<\tfrac12$` },
      { tex: t`p_L \approx A\left(\frac{p}{p_{\rm th}}\right)^{\lfloor(d+1)/2\rfloor}`, label: 'Logical error per round in a surface code: exponential improvement below threshold', vars: t`$p$: physical error rate; $p_{\rm th}\approx1\%$: threshold; $d$: code distance; $A$: constant, about 0.1` },
    ],
    misconception: t`It sounds as if checking for errors must collapse the state. It does collapse something, namely the uncertainty about which error occurred. The checks are chosen so that their results are the same for every logical state, so the stored information is untouched.`,
    quiz: [
      {
        q: t`In the three-qubit code you find $Z_1Z_2=-1$ and $Z_2Z_3=+1$. Assuming at most one bit flip, which qubit do you correct?`,
        choices: [t`Qubit 1`, t`Qubit 2`, t`Qubit 3`, t`None: the state has collapsed and is lost`],
        answer: 0,
        why: t`Qubits 2 and 3 agree, and 1 differs from 2, so 1 is the odd one out. A flip of qubit 2 would have made both checks $-1$. The checks never revealed whether the logical state was 0 or 1.`,
      },
      {
        q: t`Each physical qubit flips with probability 1%. About how often does the three-qubit code give the wrong logical bit?`,
        choices: [t`3 in 100`, t`1 in 100`, t`1 in a million`, t`3 in 10,000`],
        answer: 3,
        why: t`Two flips are needed, and there are three pairs: $3\times(0.01)^2=3\times10^{-4}$. One in a million would need all three to flip.`,
      },
      {
        q: t`A laboratory's qubits have an error rate of 3%, three times the threshold of its code. What happens if they use a larger code?`,
        choices: [t`Logical errors go down, but slowly`, t`Logical errors get more frequent`, t`Nothing changes until the code is large enough`, t`The threshold rises until it exceeds 3%`],
        answer: 1,
        why: t`Above threshold every added qubit brings in more errors than it helps to correct, so $(p/p_{\rm th})$ raised to a higher power grows. Better qubits have to come first.`,
      },
    ],
    leadsTo: t`Finding codes with less overhead and qubits with fewer errors is what the hardware race is about. The same mathematics turns up in topological phases of matter and in ideas about how spacetime encodes information.`,
  },

  hardware: {
    hook: t`The leading quantum processors are, variously, metal circuits colder than outer space, single ions floating in a vacuum and grids of atoms held by light.`,
    summary: t`A usable qubit needs two well-separated levels, a way to set it, turn it, couple it to others and read it, and isolation from everything else. Those wishes conflict, since anything that controls a qubit can also disturb it. Superconducting circuits are fast and made like chips; trapped ions and neutral atoms are perfectly identical and hold their state for seconds, but work more slowly. Nobody yet knows which approach, if any single one, will win.`,
    concepts: [
      { title: 'Superconducting circuits', body: t`A loop of superconductor with a Josephson junction behaves like an atom with levels about 5 GHz apart. Gates take 20 to 50 ns, and coherence lasts from a tenth of a millisecond to about a millisecond.` },
      { title: 'Why the junction?', body: t`A plain LC circuit is a harmonic oscillator with equal steps, so a pulse that drives 0 to 1 also drives 1 to 2. The junction makes the steps unequal, and two levels can be singled out.` },
      { title: 'Trapped ions', body: t`Charged atoms float in a line in electric fields and are controlled by lasers. Their shared vibration carries signals between them. They have the lowest error rates, with two-qubit gates that take microseconds to a millisecond.` },
      { title: 'Neutral atoms', body: t`Hundreds to thousands of atoms sit in an array of focused laser beams. Exciting one to a huge Rydberg state blocks its neighbours from following, which makes a two-qubit gate.` },
      { title: 'Other routes', body: t`Electron spins in silicon, single photons and topological qubits are also being pursued. The last would be protected by their nature, but claims to have made one are disputed.` },
      { title: 'More than a qubit count', body: t`What matters is how many operations you can do before an error, how the qubits connect and how fast it all runs. A hundred good qubits can outperform a thousand poor ones.` },
    ],
    equations: [
      { tex: t`E_{01} \approx \sqrt{8E_JE_C}-E_C, \qquad E_{12}-E_{01}\approx-E_C`, label: 'Transmon qubit: the second step is slightly smaller than the first', vars: t`$E_J$: Josephson energy (J); $E_C$: charging energy (J), typically $h\times0.2$ to $0.3$ GHz; valid for $E_J\gg E_C$` },
      { tex: t`\bar n = \frac{1}{e^{hf/k_BT}-1}`, label: 'Thermal quanta in a circuit: why the refrigerator is needed', vars: t`$f$: frequency (Hz); $T$: temperature (K); $h=6.63\times10^{-34}$ J s; $k_B=1.38\times10^{-23}$ J/K` },
      { tex: t`P_1(t) = \sin^2\left(\frac{\Omega t}{2}\right)`, label: 'Flipping a qubit with a resonant pulse', vars: t`$P_1$: probability of being in 1 after starting in 0; $\Omega$: Rabi frequency (rad/s), set by the drive strength; $\Omega t=\pi$ is a full flip` },
    ],
    misconception: t`More qubits does not automatically mean a more powerful machine. If each two-qubit gate fails 1% of the time, a circuit with a few hundred gates gives mostly noise, however many qubits the chip has. Error rate and qubit number have to improve together.`,
    quiz: [
      {
        q: t`Superconducting qubits at 5 GHz are kept near 20 mK. Why is liquid helium at 4 K not cold enough, given that some metals already superconduct there?`,
        choices: [t`At 4 K no metal is superconducting`, t`Microwaves cannot travel at 4 K`, t`At 4 K heat would excite the qubit at random`, t`At 4 K the gates would run too fast to control`],
        answer: 2,
        why: t`5 GHz corresponds to 0.24 K. At 20 mK the chance of thermal excitation is about $e^{-12}$ in theory; at 4 K the two levels would be almost equally populated. Niobium superconducts below 9 K, but that is not enough.`,
      },
      {
        q: t`Why can an ordinary LC circuit, even with no losses, not serve as a qubit controlled by simple microwave pulses?`,
        choices: [t`Its levels are evenly spaced, so the drive cannot address just two of them`, t`It has no quantum levels, because it contains billions of electrons`, t`It has only one energy level`, t`Its frequency is too low to detect`],
        answer: 0,
        why: t`A pulse at the right frequency for 0 to 1 is equally resonant for every other step, so the state spreads up the ladder. Such oscillators are quantum and are useful as memories and for readout.`,
      },
      {
        q: t`Device A has coherence 100 microseconds and gates of 25 ns. Device B has coherence 1 s and gates of 100 microseconds. Judging by these numbers alone, which statement is right?`,
        choices: [t`A fits more gates into its coherence time, because it is faster`, t`B is better in every respect, because it lasts longer`, t`They are equivalent`, t`B fits more gates into its coherence time, but is slower`],
        answer: 3,
        why: t`A: $100\,\mu\mathrm s/25$ ns = 4000 gates. B: $1\ \mathrm s/100\ \mu\mathrm s$ = 10,000 gates. The numbers resemble superconducting circuits and trapped ions. A long algorithm that runs in an hour on A could take months on B.`,
      },
    ],
    leadsTo: t`The next milestones are many logical qubits working together and gates between them. The exquisite control learned on the way feeds into quantum sensing and into simulating condensed matter.`,
  },

  'quantum-sensing': {
    hook: t`The best optical clocks would notice being raised by a few millimetres, because time runs measurably faster that much further from the Earth's centre.`,
    summary: t`The fragility that plagues quantum computers makes excellent sensors. Put a quantum system in a superposition, let the quantity you want to measure shift its phase, and read the phase out. With $N$ independent particles the precision improves as $1/\sqrt N$; entangling them can in principle improve it as $1/N$. The same principle, that you cannot look at a quantum state without disturbing it, also lets two people create a secret key and find out whether anyone has been listening.`,
    concepts: [
      { title: 'Ramsey measurement', body: t`Tip a qubit onto the equator, wait, and tip it back. Any frequency offset has turned it by $\Delta\omega\,T$, which appears as a change in the odds. Atomic clocks, magnetometers and atom gravimeters all use this.` },
      { title: 'The standard quantum limit', body: t`Each particle's result is random, so averaging over $N$ of them helps only as $1/\sqrt N$. A hundred times more atoms makes one extra decimal place.` },
      { title: 'Beating the limit', body: t`Entangled or squeezed states make the random errors partly cancel. LIGO uses squeezed light routinely. The ultimate $1/N$ is rarely reached, because the most sensitive states are also the most easily spoiled.` },
      { title: 'Sensors in the lab', body: t`Defects in diamond called NV centres detect the magnetic field of single molecules at room temperature. SQUIDs pick up the magnetic fields of a working brain.` },
      { title: 'Quantum key distribution', body: t`In BB84, Alice sends single photons in one of two bases chosen at random. Eve does not know the basis, and measuring in the wrong one leaves errors that Alice and Bob find by comparing a sample.` },
      { title: 'Going the distance', body: t`Fibre loses half the photons every 15 km or so, and an unknown state cannot be amplified. Satellites have spanned over 1000 km. True quantum repeaters are still being developed.` },
    ],
    equations: [
      { tex: t`\Delta\phi_{\rm SQL} = \frac{1}{\sqrt N}, \qquad \Delta\phi_{\rm HL} = \frac1N`, label: 'Phase precision: independent particles against the best use of entanglement', vars: t`$\Delta\phi$: uncertainty in phase (rad); $N$: number of particles; SQL: standard quantum limit; HL: Heisenberg limit` },
      { tex: t`\delta\omega \approx \frac{1}{T\sqrt{N\,(t/T)}}`, label: 'Frequency precision of a Ramsey clock', vars: t`$T$: waiting time in one run (s), no longer than the coherence time; $N$: atoms; $t$: total averaging time (s); $\delta\omega$ in rad/s; dead time ignored` },
      { tex: t`\frac{\Delta f}{f} = \frac{g\,\Delta h}{c^2} \approx 1.1\times10^{-16}\ \text{per metre}`, label: 'Gravitational shift between two clocks near the ground', vars: t`$\Delta h$: height difference (m); $g=9.8$ m/s$^2$; $c$: speed of light (m/s)` },
    ],
    misconception: t`Quantum key distribution does not send secret messages or make communication unbreakable by itself. It produces a shared random key, which is then used in ordinary encryption. It also needs a way to be sure who is at the other end, and real devices have been attacked through flaws in their hardware.`,
    quiz: [
      {
        q: t`A clock averages 1000 independent atoms. How many would it need to be 10 times more precise, with everything else the same?`,
        choices: [t`2000`, t`100,000`, t`10,000`, t`3200`],
        answer: 1,
        why: t`Precision goes as $1/\sqrt N$, so ten times better takes a hundred times as many. If precision improved as $1/N$, as ideal entanglement would allow, ten times as many would do.`,
      },
      {
        q: t`In BB84 an eavesdropper intercepts every photon, measures it in a randomly chosen basis and sends on what she found. What error rate do Alice and Bob see, in the cases where their own bases agree?`,
        choices: [t`0%`, t`50%`, t`25%`, t`100%`],
        answer: 2,
        why: t`Eve picks the wrong basis half the time, and then Bob's result is random, wrong half of the time: $\tfrac12\times\tfrac12=\tfrac14$. Such a rate gives her away at once.`,
      },
      {
        q: t`Two optical clocks can be compared to one part in $10^{18}$. What difference in height between them could you just detect?`,
        choices: [t`About 1 cm`, t`About 1 m`, t`About 100 m`, t`About 1 micrometre`],
        answer: 0,
        why: t`The shift is $1.1\times10^{-16}$ per metre, so $10^{-18}$ corresponds to about 0.9 cm. Geologists hope to use such clocks to map the gravitational potential directly.`,
      },
    ],
    leadsTo: t`Quantum sensors are now used to search for dark matter, for changes in the fundamental constants and for gravitational waves, so this branch of quantum information feeds back into fundamental physics.`,
  },
} satisfies GalaxyContent
