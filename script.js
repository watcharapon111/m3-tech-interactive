document.addEventListener('DOMContentLoaded', () => {
    
    // --- Navigation ---
    const navBtns = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            navBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const target = btn.getAttribute('data-target');
            sections.forEach(sec => {
                if(sec.id === target) {
                    sec.classList.remove('hidden');
                    sec.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    sec.classList.add('hidden');
                }
            });
        });
    });

    // --- Section 1: Explorer (Cards) ---
    const explorerData = [
        { cat: 'science', title: 'ดาราศาสตร์', desc: 'ศึกษาวัตถุบนท้องฟ้า', icon: 'fa-user-astronaut', examples: ['กล้องโทรทรรศน์', 'ดาวเทียม'] },
        { cat: 'science', title: 'ชีววิทยา', desc: 'ศึกษาสิ่งมีชีวิต', icon: 'fa-microscope', examples: ['เทคโนโลยีการแพทย์', 'การปรับปรุงพันธุ์'] },
        { cat: 'science', title: 'ฟิสิกส์', desc: 'ศึกษาสิ่งไม่มีชีวิต กายภาพ', icon: 'fa-atom', examples: ['เซลล์แสงอาทิตย์', 'เครื่องเอกซเรย์'] },
        { cat: 'science', title: 'เคมี', desc: 'ศึกษาสสาร ปฏิกิริยา', icon: 'fa-flask', examples: ['เซลล์ไฟฟ้าเคมี (แบตเตอรี่)'] },
        { cat: 'science', title: 'วิศวกรรมศาสตร์', desc: 'นำความรู้มาออกแบบ สร้างสรรค์', icon: 'fa-cogs', examples: ['เครื่องจักรกล', 'หุ่นยนต์'] },
        { cat: 'science', title: 'วิทยาการคอมพิวเตอร์', desc: 'ประมวลผล เครือข่าย', icon: 'fa-laptop-code', examples: ['อินเทอร์เน็ต', 'รถยนต์ไร้คนขับ', 'แอปพลิเคชัน Siri'] },
        { cat: 'science', title: 'วิทยาการรับรู้', desc: 'ความสัมพันธ์ระหว่างความคิด อารมณ์', icon: 'fa-brain', examples: ['เทคโนโลยีสายสื่อประสาท', 'แขนขาเทียมสั่งการจากสมอง'] },
        
        { cat: 'math', title: 'การคำนวณและวัดค่า', desc: 'อธิบายและทำนายผลลัพธ์ได้อย่างแม่นยำ', icon: 'fa-calculator', examples: ['ระบบกล้องตรวจจับความเร็ว', 'การคำนวณค่าไฟฟ้าด้วยมัลติมิเตอร์'] },
        
        { cat: 'humanities', title: 'ศาสนา', desc: 'ความเชื่อ พิธีกรรม', icon: 'fa-praying-hands', examples: ['แอปพลิเคชัน Muslim Pro', 'เข็มทิศหาทิศละหมาด'] },
        { cat: 'humanities', title: 'ภาษา', desc: 'การแสดงออกเพื่อสื่อสาร', icon: 'fa-language', examples: ['เว็บไซต์ตรวจไวยากรณ์', 'เครื่องแปลภาษา'] },
        { cat: 'humanities', title: 'ศิลปะ', desc: 'สุนทรียภาพ ความประทับใจ', icon: 'fa-palette', examples: ['เทคโนโลยี Augmented Reality (AR)', 'เครื่องพิมพ์ 3 มิติ'] }
    ];

    const cardsContainer = document.getElementById('cards-container');
    const catBtns = document.querySelectorAll('.cat-btn');

    function renderCards(category) {
        cardsContainer.innerHTML = '';
        const filtered = explorerData.filter(d => d.cat === category);
        
        filtered.forEach(data => {
            const card = document.createElement('div');
            card.className = 'flip-card';
            card.innerHTML = `
                <div class="flip-card-inner">
                    <div class="flip-card-front">
                        <i class="fa-solid ${data.icon}"></i>
                        <h3>${data.title}</h3>
                        <p>${data.desc}</p>
                    </div>
                    <div class="flip-card-back">
                        <h4>ตัวอย่างเทคโนโลยี</h4>
                        <ul>
                            ${data.examples.map(ex => `<li><i class="fa-solid fa-check-circle"></i> ${ex}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            `;
            card.addEventListener('click', () => card.classList.toggle('flipped'));
            cardsContainer.appendChild(card);
        });
    }

    catBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            catBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderCards(btn.getAttribute('data-cat'));
        });
    });
    
    // Initial render
    renderCards('science');


    // --- Section 2: Simulations ---
    
    // Sim A: Speed Camera
    const timeSlider = document.getElementById('time-slider');
    const timeVal = document.getElementById('time-val');
    const runBtn = document.getElementById('run-sim-btn');
    const simCar = document.getElementById('sim-car');
    const simResult = document.getElementById('sim-result');
    const distance = 1000; // meters

    timeSlider.addEventListener('input', (e) => {
        timeVal.textContent = e.target.value;
    });

    runBtn.addEventListener('click', () => {
        const timeSec = parseInt(timeSlider.value);
        runBtn.disabled = true;
        
        // Reset car
        simCar.style.transition = 'none';
        simCar.style.left = '10%';
        simResult.querySelector('.status').textContent = 'กำลังคำนวณ...';
        simResult.querySelector('.status').style.color = '#64748b';
        simResult.querySelector('p span').textContent = '-';
        
        setTimeout(() => {
            // Animate car 
            simCar.style.transition = `left 2s linear`;
            simCar.style.left = '90%';
            
            setTimeout(() => {
                // Calculate Speed: v = s/t (m/s) -> km/h = (m/s) * 3.6
                const speedMs = distance / timeSec;
                const speedKmh = Math.round(speedMs * 3.6);
                
                simResult.querySelector('p span').textContent = speedKmh;
                
                const statusEl = simResult.querySelector('.status');
                const expEl = document.getElementById('speed-explanation');
                if(speedKmh > 90) {
                    statusEl.textContent = 'ระวัง! ความเร็วเกินกฎหมายกำหนด (90 กม./ชม.)';
                    statusEl.style.color = '#ef4444';
                    expEl.textContent = `คำอธิบาย: รถวิ่งด้วยความเร็ว ${speedKmh} กม./ชม. ซึ่งคำนวณจากสูตร v = s/t (1,000 ม. / ${timeSec} วิ) ถือว่าเกินขีดจำกัดที่กฎหมายกำหนด จึงต้องถูกออกใบสั่ง`;
                } else {
                    statusEl.textContent = 'ความเร็วอยู่ในเกณฑ์ปกติ';
                    statusEl.style.color = '#10b981';
                    expEl.textContent = `คำอธิบาย: รถวิ่งด้วยความเร็ว ${speedKmh} กม./ชม. ซึ่งคำนวณจากสูตร v = s/t (1,000 ม. / ${timeSec} วิ) อยู่ในเกณฑ์ที่ปลอดภัยตามกฎหมายกำหนด`;
                }
                runBtn.disabled = false;
            }, 2000);
        }, 50);
    });

    // Sim B: Multimeter
    const probes = document.querySelectorAll('.probe');
    const terminals = document.querySelectorAll('.terminal');
    const mmScreen = document.getElementById('mm-screen');
    const batteryStatus = document.getElementById('battery-status');
    let connected = { pos: false, neg: false };

    // Set up drag and drop for probes
    probes.forEach(probe => {
        probe.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('probe-id', e.target.id);
            setTimeout(() => e.target.style.opacity = '0.5', 0);
        });
        probe.addEventListener('dragend', (e) => {
            e.target.style.opacity = '1';
        });
    });

    terminals.forEach(term => {
        term.addEventListener('dragover', (e) => e.preventDefault());
        term.addEventListener('drop', (e) => {
            e.preventDefault();
            const probeId = e.dataTransfer.getData('probe-id');
            // Ensure only dragging probes here
            if(probeId !== 'probe-red' && probeId !== 'probe-black') return;
            
            const probe = document.getElementById(probeId);
            
            // Append visually
            term.appendChild(probe);
            probe.style.position = 'absolute';
            probe.style.top = '-40px';
            probe.style.left = '10px';
            term.classList.add('active');

            // Logic checking
            if(term.classList.contains('pos')) {
                connected.pos = probeId;
            } else if(term.classList.contains('neg')) {
                connected.neg = probeId;
            }

            checkMultimeter();
        });
    });

    function checkMultimeter() {
        if(connected.pos && connected.neg) {
            // Check if polarities are correct (Red to +, Black to -)
            let isReversed = (connected.pos === 'probe-black' || connected.neg === 'probe-red');
            
            // Randomize a voltage around 1.5 or 1.2
            const isGood = Math.random() > 0.4;
            let voltageNum = isGood ? (1.5 + Math.random()*0.15) : (1.2 + Math.random()*0.1);
            
            if(isReversed) {
                voltageNum = -voltageNum;
            }
            
            const voltage = voltageNum.toFixed(2);
            mmScreen.textContent = voltage;
            const expEl = document.getElementById('mm-explanation');
            
            if(isReversed) {
                 batteryStatus.textContent = "ต่อสลับขั้ว (ค่าติดลบ)";
                 batteryStatus.style.color = '#eab308';
                 expEl.textContent = `คำอธิบาย: เมื่อนำสายสีแดง (+) ไปแตะขั้วลบ และสายสีดำ (-) ไปแตะขั้วบวก จะทำให้กระแสไฟไหลกลับทิศ เครื่องจึงแสดงค่าติดลบ (-${Math.abs(voltage)}V) ต้องสลับสายให้ถูกต้อง`;
            } else if(parseFloat(voltage) >= 1.5) {
                batteryStatus.textContent = "แบตเตอรี่อยู่ในสภาพปกติ (>= 1.5V)";
                batteryStatus.style.color = '#10b981';
                expEl.textContent = `คำอธิบาย: แบตเตอรี่ใหม่ที่ปกติควรมีแรงดันไฟฟ้าประมาณ 1.5V ค่าที่วัดได้ ${voltage}V แสดงว่ายังมีประจุไฟฟ้าเพียงพอต่อการใช้งาน`;
            } else {
                batteryStatus.textContent = "แบตเตอรี่เริ่มเสื่อมสภาพ (< 1.5V)";
                batteryStatus.style.color = '#ef4444';
                expEl.textContent = `คำอธิบาย: แบตเตอรี่เริ่มเสื่อมสภาพหรือใกล้หมดประจุ ค่าแรงดันจึงลดลงเหลือเพียง ${voltage}V (ต่ำกว่า 1.5V) ควรพิจารณาเปลี่ยนก้อนใหม่`;
            }
        } else {
            mmScreen.textContent = "0.00";
            batteryStatus.textContent = "";
            document.getElementById('mm-explanation').textContent = "";
        }
    }


    // --- Section 3: Quiz ---
    // URL สำหรับส่งคะแนนไป Google Sheets (ได้จาก Google Apps Script)
    const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxiyhhg0PABXLa-hQYTutNhwaIHfoYiJZt59jsNLGPE4jSbaR7Ib4GYpTcuVn0LgVyY/exec"; 
    
    let studentData = { name: '', number: '' };

    const quizItemsData = [
        { text: 'กล้องโทรทรรศน์', correct: 'วิทยาศาสตร์', exp: 'ดาราศาสตร์เป็นสาขาหนึ่งของวิทยาศาสตร์ธรรมชาติที่ใช้กล้องโทรทรรศน์ศึกษาดวงดาว' },
        { text: 'การปรับปรุงพันธุ์พืช', correct: 'วิทยาศาสตร์', exp: 'เป็นเทคโนโลยีที่นำความรู้ทางชีววิทยา (วิทยาศาสตร์) มาประยุกต์ใช้' },
        { text: 'รถยนต์ไร้คนขับ', correct: 'วิทยาศาสตร์', exp: 'ประยุกต์ใช้วิทยาการคอมพิวเตอร์ (วิทยาศาสตร์ประยุกต์) ด้าน AI และเซ็นเซอร์' },
        { text: 'แอปพลิเคชัน Siri', correct: 'วิทยาศาสตร์', exp: 'เป็นการประมวลผลทางคอมพิวเตอร์และการรับรู้ (วิทยาศาสตร์ประยุกต์)' },
        { text: 'เครื่องจักรกลอุตสาหกรรม', correct: 'วิทยาศาสตร์', exp: 'เกิดจากการนำความรู้ด้านวิศวกรรมศาสตร์ (วิทยาศาสตร์ประยุกต์) มาพัฒนา' },
        { text: 'กล้องตรวจจับความเร็ว', correct: 'คณิตศาสตร์', exp: 'ใช้สมการทางคณิตศาสตร์ (v = s/t) เพื่อคำนวณหาความเร็วเฉลี่ยของรถ' },
        { text: 'มัลติมิเตอร์วัดไฟฟ้า', correct: 'คณิตศาสตร์', exp: 'ใช้ความรู้คณิตศาสตร์ในการอ่านค่า แปลผล และอธิบายปริมาณทางไฟฟ้าที่วัดได้' },
        { text: 'แอปพลิเคชัน Muslim Pro', correct: 'มนุษยศาสตร์', exp: 'สร้างขึ้นเพื่อตอบสนองด้านศาสนาและความเชื่อ ซึ่งเป็นศาสตร์ด้านมนุษยศาสตร์' },
        { text: 'เว็บไซต์ตรวจไวยากรณ์', correct: 'มนุษยศาสตร์', exp: 'เกี่ยวข้องกับหลักภาษาศาสตร์และการสื่อสารของมนุษย์ (มนุษยศาสตร์)' },
        { text: 'เทคโนโลยี AR สร้างงานศิลปะ', correct: 'มนุษยศาสตร์', exp: 'ใช้เพื่อสื่อสุนทรียภาพและความประทับใจทางศิลปะ (มนุษยศาสตร์)' }
    ];

    const preQuizForm = document.getElementById('pre-quiz-form');
    const quizMainArea = document.getElementById('quiz-main-area');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    const dragItemsContainer = document.getElementById('drag-items');
    const dropAreas = document.querySelectorAll('.drop-area');
    const checkQuizBtn = document.getElementById('check-quiz');
    const resetQuizBtn = document.getElementById('reset-quiz');
    const retryQuizBtn = document.getElementById('retry-quiz');
    const quizActionsContainer = document.getElementById('quiz-actions-container');
    const quizResultArea = document.getElementById('quiz-result-area');
    const finalScoreDisplay = document.getElementById('final-score-display');
    const explanationList = document.getElementById('explanation-list');
    const saveStatus = document.getElementById('save-status');

    startQuizBtn.addEventListener('click', () => {
        const sName = document.getElementById('student-name').value.trim();
        const sNum = document.getElementById('student-number').value.trim();
        if(!sName || !sNum) {
            alert('กรุณากรอกชื่อ-นามสกุล และเลขที่ให้ครบถ้วนก่อนเริ่มทำแบบทดสอบครับ');
            return;
        }
        studentData.name = sName;
        studentData.number = sNum;
        document.getElementById('display-sname').textContent = sName;
        document.getElementById('display-snum').textContent = sNum;
        
        preQuizForm.classList.add('hidden');
        quizMainArea.classList.remove('hidden');
        initQuiz();
    });

    function initQuiz() {
        quizActionsContainer.classList.remove('hidden');
        quizResultArea.classList.add('hidden');
        
        dragItemsContainer.innerHTML = '';
        dropAreas.forEach(area => area.innerHTML = '');
        
        // Shuffle array
        const shuffled = [...quizItemsData].sort(() => 0.5 - Math.random());
        
        shuffled.forEach((item, index) => {
            const el = document.createElement('div');
            el.className = 'drag-item';
            el.draggable = true;
            el.id = `quiz-item-${index}`;
            el.textContent = item.text;
            el.dataset.correct = item.correct;
            el.dataset.exp = item.exp;
            
            el.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('quiz-item-id', e.target.id);
            });
            
            dragItemsContainer.appendChild(el);
        });
    }

    dropAreas.forEach(area => {
        area.addEventListener('dragover', e => {
            e.preventDefault();
            area.parentElement.style.transform = 'scale(1.02)';
        });
        area.addEventListener('dragleave', e => {
            area.parentElement.style.transform = 'scale(1)';
        });
        area.addEventListener('drop', e => {
            e.preventDefault();
            area.parentElement.style.transform = 'scale(1)';
            const id = e.dataTransfer.getData('quiz-item-id');
            if(!id) return; // Prevent interference from probes
            
            const draggedEl = document.getElementById(id);
            if(draggedEl) {
                area.appendChild(draggedEl);
            }
        });
    });
    
    // Also allow dropping back to starting container
    dragItemsContainer.addEventListener('dragover', e => e.preventDefault());
    dragItemsContainer.addEventListener('drop', e => {
         e.preventDefault();
         const id = e.dataTransfer.getData('quiz-item-id');
         if(!id) return;
         
         const draggedEl = document.getElementById(id);
         if(draggedEl) {
             dragItemsContainer.appendChild(draggedEl);
         }
    });

    checkQuizBtn.addEventListener('click', () => {
        let score = 0;
        let total = quizItemsData.length;
        let placed = 0;
        
        // check completion
        dropAreas.forEach(area => {
            placed += area.querySelectorAll('.drag-item').length;
        });
        if(placed < total) {
            alert("กรุณาลากจับคู่ให้ครบทุกป้ายก่อนส่งคำตอบครับ");
            return;
        }

        explanationList.innerHTML = ''; // Clear old explanations
        
        dropAreas.forEach(area => {
            const category = area.parentElement.getAttribute('data-category');
            const items = area.querySelectorAll('.drag-item');
            
            items.forEach(item => {
                const isCorrect = item.dataset.correct === category;
                if(isCorrect) score++;
                
                item.classList.add(isCorrect ? 'correct-item' : 'incorrect-item');
                item.draggable = false; // Disable dragging after check

                // Create explanation entry
                const expItem = document.createElement('div');
                expItem.style.padding = '1rem';
                expItem.style.borderRadius = '8px';
                expItem.style.backgroundColor = isCorrect ? '#f0fdf4' : '#fef2f2';
                expItem.style.borderLeft = `4px solid ${isCorrect ? '#10b981' : '#ef4444'}`;
                
                expItem.innerHTML = `
                    <div style="font-weight: bold; margin-bottom: 0.5rem; color: ${isCorrect ? '#15803d' : '#b91c1c'}">
                        ${isCorrect ? '<i class="fa-solid fa-check"></i> ถูกต้อง' : '<i class="fa-solid fa-xmark"></i> ไม่ถูกต้อง'} : ${item.textContent} 
                        (${isCorrect ? 'จัดอยู่ในหมวด ' + category : 'ที่จริงแล้วอยู่ในหมวด ' + item.dataset.correct})
                    </div>
                    <div style="font-size: 0.9rem; color: #475569;">
                        <strong>เหตุผล:</strong> ${item.dataset.exp}
                    </div>
                `;
                explanationList.appendChild(expItem);
            });
        });
        
        // Show result area
        quizActionsContainer.classList.add('hidden');
        quizResultArea.classList.remove('hidden');
        finalScoreDisplay.textContent = `${score} / ${total}`;
        
        // Save to Google Sheets
        saveScoreToSheets(studentData.name, studentData.number, score, total);
    });

    function saveScoreToSheets(name, number, score, total) {
        if(GOOGLE_SCRIPT_URL === "YOUR_GOOGLE_APPS_SCRIPT_URL_HERE") {
            saveStatus.textContent = "ยังไม่ได้เชื่อมต่อ Google Sheets (ไม่สามารถบันทึกคะแนนได้)";
            saveStatus.style.color = '#ef4444';
            return;
        }

        saveStatus.textContent = "กำลังบันทึกคะแนนลงระบบ...";
        saveStatus.style.color = '#64748b';

        // Prepare data as FormData
        const formData = new URLSearchParams();
        formData.append('name', name);
        formData.append('number', number);
        formData.append('score', score);
        formData.append('total', total);

        fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            body: formData,
            mode: 'no-cors' // Google Apps Script POST without setting up complex CORS on server side
        }).then(() => {
            // Because of no-cors, we can't read the exact response, assume success if no error thrown
            saveStatus.innerHTML = '<i class="fa-solid fa-check-circle"></i> บันทึกคะแนนสำเร็จ!';
            saveStatus.style.color = '#10b981';
        }).catch(err => {
            saveStatus.textContent = "เกิดข้อผิดพลาดในการบันทึกคะแนน";
            saveStatus.style.color = '#ef4444';
            console.error(err);
        });
    }

    resetQuizBtn.addEventListener('click', initQuiz);
    retryQuizBtn.addEventListener('click', initQuiz);

    
});

// Keyframes for animations
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(styleSheet);
