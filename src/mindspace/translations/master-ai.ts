import type { LabTh } from "../seeders/types";

// Thai lab text, keyed by lab id.
const th: Record<string, LabTh> = {
  "ai-01-machine-learning-basics-quiz": {
    "title": "ทดสอบ: พื้นฐาน Machine Learning",
    "instructions": "โมเดลได้ 99% บนข้อมูลเทรนแต่ 60% บนข้อมูลใหม่ ปัญหาที่น่าจะเป็นที่สุดคืออะไร",
    "options": [
      "Underfitting",
      "Overfitting",
      "ไม่มี loss function",
      "label เป็นแบบ unsupervised"
    ],
    "explanation": "โมเดลจดจำชุดเทรนแทนที่จะเรียนรู้แพตเทิร์นที่ใช้ได้กว้าง ควรตัดสินโมเดลจากข้อมูลที่มันไม่เคยเทรนเสมอ"
  },
  "ai-02-neural-networks-quiz": {
    "title": "ทดสอบ: Neural Networks",
    "instructions": "ทำไม neural network ต้องมี activation function แบบไม่เชิงเส้น",
    "options": [
      "เพื่อให้เทรนเร็วขึ้น",
      "ถ้าไม่มี การซ้อนชั้นจะยุบเป็นฟังก์ชันเชิงเส้นเดียว",
      "เพื่อลดจำนวน weight",
      "เพื่อแปลงข้อความเป็นตัวเลข"
    ],
    "explanation": "เลเยอร์เชิงเส้นที่ซ้อนกันยังคงเป็นเชิงเส้น ความไม่เชิงเส้นทำให้เครือข่ายจำลองความสัมพันธ์ที่โค้งและซับซ้อนได้"
  },
  "ai-03-transformers-and-attention-quiz": {
    "title": "ทดสอบ: Transformers และ Attention",
    "instructions": "คะแนน attention ระหว่างสอง token มาจากอะไร",
    "options": [
      "ระยะห่างของทั้งสองในประโยค",
      "dot product ของ query ของ token หนึ่งกับ key ของอีกตัว",
      "จำนวนครั้งที่แต่ละ token ปรากฏ",
      "ความยาวของลำดับทั้งหมด"
    ],
    "explanation": "query ของ token ถูกเทียบกับ key ของทุก token อื่น แล้ว softmax แปลงคะแนนเป็นน้ำหนักบน value"
  },
  "ai-04-tokens-and-embeddings-quiz": {
    "title": "ทดสอบ: Token และ Embedding",
    "instructions": "สองประโยคไม่มีคำร่วมกันแต่ความหมายเหมือนกัน embedding ของทั้งสองจะเป็นอย่างไร",
    "options": [
      "ไม่เกี่ยวข้องกันเลย",
      "ชี้ไปทิศทางคล้ายกัน cosine similarity จึงสูง",
      "เหมือนกันทุกตัวเลข",
      "เทียบได้เฉพาะเมื่อยาวเท่ากัน"
    ],
    "explanation": "Embedding เก็บความหมาย ไม่ใช่การสะกด ความหมายคล้ายกันให้เวกเตอร์ใกล้กัน นั่นคือเหตุที่ semantic search ใช้ได้"
  },
  "ai-05-how-llms-work-quiz": {
    "title": "ทดสอบ: LLM ทำงานอย่างไร",
    "instructions": "ทำไม prompt เดียวกันจึงให้คำตอบต่างกันจาก LLM ได้",
    "options": [
      "โมเดลเทรนตัวเองใหม่หลังทุกคำขอ",
      "token ถัดไปถูกสุ่มจากการแจกแจงความน่าจะเป็น",
      "tokenizer เปลี่ยนทุกครั้ง",
      "โมเดลลืม weight ของตัวเอง"
    ],
    "explanation": "โมเดลให้ความน่าจะเป็นและ sampler เลือก token temperature สูงให้ความหลากหลายมากขึ้น temperature 0 เกือบแน่นอนตายตัว"
  },
  "ai-06-prompt-engineering-quiz": {
    "title": "ทดสอบ: Prompt Engineering",
    "instructions": "คุณต้องการให้โมเดลคืนเอาต์พุตในรูปแบบที่แน่นอนเสมอ ขั้นแรกที่มักเชื่อถือได้ที่สุดคืออะไร",
    "options": [
      "เขียนคำอธิบายรูปแบบให้ยาวขึ้น",
      "ใส่ตัวอย่างอินพุต/เอาต์พุตสองสามคู่ใน prompt",
      "เพิ่ม temperature",
      "เอา system prompt ออก"
    ],
    "explanation": "ตัวอย่าง few-shot แสดงแพตเทิร์นตรง ๆ และมักเชื่อถือได้กว่าการอธิบาย ใช้คู่กับรูปแบบเอาต์พุตตายตัว"
  },
  "ai-07-context-window-quiz": {
    "title": "ทดสอบ: Context Window",
    "instructions": "แชตยาวเกิน context window ของโมเดล วิธีไหนทำให้ใช้งานต่อได้โดยไม่เสียใจความ",
    "options": [
      "เพิ่ม temperature",
      "สรุปรอบก่อนหน้าเป็นโน้ตสั้น ๆ และเก็บรอบล่าสุดไว้",
      "ลบ system prompt",
      "บอกให้โมเดลจำให้แน่นขึ้น"
    ],
    "explanation": "โมเดลรู้เฉพาะสิ่งที่อยู่ในหน้าต่าง การสรุปรอบเก่าคืน token ขณะรักษาบริบทสำคัญไว้"
  },
  "ai-08-rag-quiz": {
    "title": "ทดสอบ: RAG (Retrieval-Augmented Generation)",
    "instructions": "แชตบอต RAG ตอบผิด โมเดลไม่มีปัญหา แต่ chunk ที่ดึงมาไม่เกี่ยวข้อง ควรแก้อะไรก่อน",
    "options": [
      "Retrieval: การแบ่ง chunk, embedding หรือการค้นหา",
      "temperature",
      "weight ของโมเดล",
      "tokenizer"
    ],
    "explanation": "ถ้าบริบทผิด โมเดลที่ดีก็ยังตอบผิด ควรประเมินและปรับปรุง retrieval ก่อนแตะส่วน generation"
  },
  "ai-09-vector-database-quiz": {
    "title": "ทดสอบ: Vector Database",
    "instructions": "ทำไม vector database จึงใช้ index แบบ approximate nearest neighbour (ANN)",
    "options": [
      "รับประกันความแม่นยำสมบูรณ์",
      "แลกความแม่นยำเล็กน้อยกับการค้นหาที่เร็วขึ้นมากเมื่อมีขนาดใหญ่",
      "ทำให้ไม่ต้องมี embedding",
      "เก็บข้อความแทนเวกเตอร์"
    ],
    "explanation": "การเทียบกับทุกเวกเตอร์ช้าเกินไปเมื่อมีหลายล้านแถว index ANN อย่าง HNSW หาเพื่อนบ้านที่ใกล้มากได้เร็ว"
  },
  "ai-10-fine-tuning-quiz": {
    "title": "ทดสอบ: Fine-tuning",
    "instructions": "ผู้ช่วยของคุณต้องตอบคำถามเกี่ยวกับคู่มือสินค้าที่เปลี่ยนทุกสัปดาห์ วิธีที่ดีที่สุดคืออะไร",
    "options": [
      "fine-tune โมเดลทุกสัปดาห์",
      "ใช้ RAG บนคู่มือ",
      "ทำให้ prompt ยาวขึ้นโดยไม่ใส่เอกสาร",
      "ลด temperature"
    ],
    "explanation": "RAG อัปเดตได้ด้วยการแก้เอกสารและอ้างอิงแหล่งที่มาได้ Fine-tuning เหมาะกับพฤติกรรมและสไตล์ ไม่ใช่ข้อเท็จจริงที่เปลี่ยนบ่อย"
  },
  "ai-11-ai-agents-quiz": {
    "title": "ทดสอบ: AI Agents",
    "instructions": "อะไรที่แยกเอเจนต์ออกจากแชตบอตธรรมดาได้ชัดที่สุด",
    "options": [
      "ใช้โมเดลที่ใหญ่กว่า",
      "รันในลูป เลือกการกระทำและใช้เครื่องมือจนงานเสร็จ",
      "ไม่เคยทำผิดพลาด",
      "ไม่ใช้ context window"
    ],
    "explanation": "เอเจนต์ตัดสินใจ ลงมือผ่านเครื่องมือ สังเกตผล และทำซ้ำ ลูปนั้นคือลักษณะเฉพาะ ไม่ใช่ขนาดโมเดล"
  },
  "ai-12-tool-calling-quiz": {
    "title": "ทดสอบ: Tool Calling",
    "instructions": "ใครเป็นผู้รันเครื่องมือจริง ๆ เมื่อโมเดลใช้ tool calling",
    "options": [
      "ตัวโมเดลเอง",
      "โค้ดแอปของคุณ โดยใช้อาร์กิวเมนต์ที่โมเดลสร้าง",
      "tokenizer",
      "vector database"
    ],
    "explanation": "โมเดลปล่อยเพียงคำขอแบบมีโครงสร้าง โค้ดของคุณรันฟังก์ชัน คุณจึงต้องตรวจสอบอาร์กิวเมนต์และบังคับใช้สิทธิ์"
  },
  "ai-13-mcp-quiz": {
    "title": "ทดสอบ: Model Context Protocol (MCP)",
    "instructions": "MCP แก้ปัญหาหลักอะไร",
    "options": [
      "ทำให้โมเดลเล็กลง",
      "แทนที่ integration แบบกำหนดเองจำนวนมากด้วยโปรโตคอลร่วมหนึ่งเดียว",
      "สร้าง embedding เร็วขึ้น",
      "ทำให้ไม่ต้องใช้เครื่องมือ"
    ],
    "explanation": "เมื่อมีโปรโตคอลร่วม MCP client ใดก็ใช้ MCP server ใดก็ได้ integration จึงโตแบบ N บวก M แทน N คูณ M"
  },
  "ai-14-agentic-workflows-quiz": {
    "title": "ทดสอบ: Agentic Workflows",
    "instructions": "คุณต้องรันสามขั้นตายตัวเดิมกับทุกเอกสาร: ดึงข้อมูล ตรวจสอบ สรุป แบบไหนเหมาะที่สุด",
    "options": [
      "เอเจนต์ที่ล่องลอยอิสระ",
      "prompt chain ที่มีการตรวจระหว่างขั้น",
      "prompt ใหญ่ก้อนเดียวไม่มีโครงสร้าง",
      "fine-tune โมเดลใหม่"
    ],
    "explanation": "เมื่อรู้ขั้นตอนล่วงหน้า workflow ตายตัวถูกกว่า คาดเดาได้กว่า และทดสอบง่ายกว่าเอเจนต์"
  },
  "ai-15-evals-quiz": {
    "title": "ทดสอบ: Evals",
    "instructions": "คุณปรับ prompt เพื่อแก้คำตอบแย่หนึ่งข้อ รู้ได้อย่างไรว่าไม่ได้ทำเคสอื่นพัง",
    "options": [
      "รันชุด eval ทั้งหมดซ้ำและเทียบคะแนน",
      "อ่านคำตอบใหม่หนึ่งครั้งแล้วเชื่อ",
      "เพิ่ม temperature",
      "เทรนโมเดลใหม่"
    ],
    "explanation": "ชุดทดสอบตายตัวที่รันหลังทุกการเปลี่ยนเผย regression การตรวจตัวอย่างเดียวพิสูจน์อะไรเกี่ยวกับส่วนที่เหลือไม่ได้"
  },
  "ai-16-hallucinations-quiz": {
    "title": "ทดสอบ: Hallucinations",
    "instructions": "การเปลี่ยนแปลงไหนลด hallucination ของข้อเท็จจริงในผู้ช่วยถามตอบได้ดีที่สุด",
    "options": [
      "ยึดคำตอบกับแหล่งที่ดึงมาและบังคับให้อ้างอิง",
      "ทำให้คำตอบยาวขึ้น",
      "เอาคำสั่งทั้งหมดออก",
      "ใช้ temperature สูงขึ้น"
    ],
    "explanation": "ข้อเท็จจริงที่มาจากแหล่งจริงพร้อมการอ้างอิงที่ผู้ใช้ตรวจได้ มีโอกาสถูกแต่งขึ้นน้อยกว่าข้อเท็จจริงที่นึกจาก weight ของโมเดลมาก"
  },
  "ai-17-guardrails-quiz": {
    "title": "ทดสอบ: Guardrails",
    "instructions": "ทำไม system prompt ที่บอกว่า \"ห้ามเปิดเผยความลับ\" จึงไม่เพียงพอด้วยตัวเอง",
    "options": [
      "prompt เป็นคำขอที่โมเดลอาจไม่ทำตาม ส่วน guardrail บังคับขีดจำกัด",
      "prompt ถูกเพิกเฉยเสมอ",
      "ความลับ tokenise ไม่ได้",
      "guardrail ช้ากว่า prompt จึงไม่เคยถูกใช้"
    ],
    "explanation": "โมเดลอาจถูกหลอกหรือพลาดเอง บังคับขีดจำกัดในโค้ด เช่นตัวกรองเอาต์พุตและเครื่องมือที่มีสิทธิ์น้อยที่สุด และซ้อนเป็นชั้น"
  },
  "ai-18-multimodal-ai-quiz": {
    "title": "ทดสอบ: Multimodal AI",
    "instructions": "โดยทั่วไป multimodal transformer จัดการภาพอย่างไร",
    "options": [
      "มองข้ามภาพและอ่านแต่ข้อความ",
      "แปลงแพตช์ภาพเป็นเวกเตอร์ embedding และทำ attention ร่วมกับ token ข้อความ",
      "แปลงภาพเป็นแถวในฐานข้อมูล",
      "ต้องให้มนุษย์อธิบายภาพก่อน"
    ],
    "explanation": "ภาพถูกตัดเป็นแพตช์ เข้ารหัสเป็นเวกเตอร์ และประมวลผลร่วมกับ token ข้อความในเลเยอร์ attention เดียวกัน"
  },
  "ai-19-ai-security-quiz": {
    "title": "ทดสอบ: ความปลอดภัยของ AI",
    "instructions": "เอเจนต์อ่านอีเมลทำตามบรรทัดซ่อนในอีเมลที่สั่งให้ส่งต่อไฟล์ นี่คือการโจมตีแบบใด",
    "options": [
      "Overfitting",
      "Indirect prompt injection",
      "ข้อผิดพลาดของ tokenisation",
      "Gradient descent"
    ],
    "explanation": "คำสั่งที่ซ่อนในเนื้อหาที่โมเดลอ่านคือ indirect prompt injection จำกัดความเสียหายด้วยเครื่องมือสิทธิ์น้อยที่สุดและการอนุมัติโดยมนุษย์"
  },
  "ai-20-responsible-ai-quiz": {
    "title": "ทดสอบ: Responsible AI",
    "instructions": "โมเดลสินเชื่อมีความแม่นยำรวม 90% ควรตรวจอะไรก่อนเชื่อถือมัน",
    "options": [
      "ความแม่นยำของผู้สมัครแต่ละกลุ่ม ไม่ใช่แค่ค่าเฉลี่ย",
      "ไม่ต้องตรวจ: 90% พอแล้ว",
      "ขนาดของโมเดลเท่านั้น",
      "prompt ยาวหรือไม่"
    ],
    "explanation": "ค่าเฉลี่ยอาจซ่อนโมเดลที่ทำงานแย่กว่ามากสำหรับบางกลุ่ม ทดสอบแยกกลุ่มและให้มนุษย์รับผิดชอบการตัดสินใจเดิมพันสูง"
  }
};

export default th;
