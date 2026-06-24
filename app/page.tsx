export default function Home() {
  return (
    <div className="page-shell">
      <main className="page-container">
        <section className="profile-card">
          <div className="profile-avatar">ศศ</div>
          <div>
            <p className="section-label">ผู้พัฒนาเว็บ</p>
            <h2>นางสาวศศิกานต์ ศรีลาดเลา</h2>
            <p className="profile-description">
              ระดับการศึกษา ปวส. | ความเชี่ยวชาญ: ครีเอเตอร์
              <br />
              ออกแบบ UX/UI และพัฒนาเว็บให้ใช้งานง่ายบนมือถือ ช่วยให้ลูกค้าสามารถแจ้งซ่อมและติดตามงานได้ทันที
            </p>
          </div>
        </section>

        <section className="hero-card">
          <div className="hero-badge">บริการรับซ่อมอุปกรณ์ไอทีออนไลน์</div>
          <h1>แจ้งซ่อมง่าย ผ่านมือถือ พร้อมติดตามสถานะได้ทันที</h1>
          <p className="hero-description">
            ระบบซ่อมอุปกรณ์ IT ออกแบบ UX/UI สำหรับมือถือ ช่วยให้การแจ้งปัญหาและติดตามงานเป็นเรื่องง่ายดาย
          </p>

          <div className="hero-actions">
            <a href="#request" className="button button-primary">
              แจ้งซ่อมทันที
            </a>
            <a href="#status" className="button button-outline">
              ดูสถานะซ่อม
            </a>
          </div>

          <div className="hero-meta">
            <span>ตอบกลับภายใน 30 นาที</span>
            <span>ประเมินราคาเบื้องต้นฟรี</span>
            <span>ใช้งานบนมือถือได้เต็มรูปแบบ</span>
          </div>
        </section>

        <section className="section-summary">
          <div className="summary-item">
            <strong>เข้าใจง่าย</strong>
            <span>มีขั้นตอนที่ชัดเจนและปุ่มที่ใช้งานได้สะดวก</span>
          </div>
          <div className="summary-item">
            <strong>ตอบโจทย์ผู้ใช้</strong>
            <span>ออกแบบให้เหมาะสำหรับการใช้งานบนจอเล็ก</span>
          </div>
          <div className="summary-item">
            <strong>เชื่อถือได้</strong>
            <span>กระบวนการซ่อมชัดเจน พร้อมติดตามได้ทุกขั้นตอน</span>
          </div>
        </section>

        <section className="section-panel" id="services">
          <div className="section-header">
            <p className="section-label">บริการของเรา</p>
            <h2>ฟีเจอร์ UX/UI ที่ช่วยให้การแจ้งซ่อมง่ายขึ้น</h2>
          </div>
          <div className="feature-grid">
            <article className="feature-item">
              <h3>แจ้งปัญหาเร็ว</h3>
              <p>เลือกอุปกรณ์และบรรยายอาการได้อย่างชัดเจน พร้อมรูปประกอบ</p>
            </article>
            <article className="feature-item">
              <h3>ประเมินราคาโปร่งใส</h3>
              <p>เสนอต้นทุนและแจ้งระยะเวลาการซ่อมโดยไม่ต้องรอนาน</p>
            </article>
            <article className="feature-item">
              <h3>ติดตามสถานะ</h3>
              <p>ดูสถานะซ่อมผ่านมือถือ รู้ทันทีว่าอุปกรณ์อยู่ขั้นตอนไหน</p>
            </article>
            <article className="feature-item">
              <h3>บริการหลังซ่อม</h3>
              <p>คำแนะนำการใช้งานและการบำรุงรักษาหลังงานเสร็จ</p>
            </article>
          </div>
        </section>

        <section className="section-panel" id="request">
          <div className="section-header">
            <p className="section-label">ขั้นตอนการใช้งาน</p>
            <h2>3 ขั้นตอนเพื่อการซ่อมที่รวดเร็วและชัดเจน</h2>
          </div>
          <div className="steps-grid">
            <article className="step-card">
              <span className="step-number">1</span>
              <h3>แจ้งรายละเอียด</h3>
              <p>ส่งอาการที่พบและข้อมูลอุปกรณ์เพื่อให้ช่างประเมิน</p>
            </article>
            <article className="step-card">
              <span className="step-number">2</span>
              <h3>ยืนยันราคา</h3>
              <p>รับคำประเมินและยืนยันก่อนเริ่มซ่อม</p>
            </article>
            <article className="step-card">
              <span className="step-number">3</span>
              <h3>ติดตามผล</h3>
              <p>ดูสถานะการซ่อมและเตรียมรับอุปกรณ์กลับ</p>
            </article>
          </div>
        </section>

        <section className="section-panel" id="status">
          <div className="section-header">
            <p className="section-label">อุปกรณ์ที่รับซ่อม</p>
            <h2>รองรับทั้งอุปกรณ์ IT ทั่วไป</h2>
          </div>
          <div className="device-grid">
            <div className="device-chip">โน้ตบุ๊ก</div>
            <div className="device-chip">พีซี</div>
            <div className="device-chip">มือถือ / แท็บเล็ต</div>
            <div className="device-chip">ปริ้นเตอร์</div>
            <div className="device-chip">เครือข่าย</div>
            <div className="device-chip">ฮาร์ดแวร์</div>
          </div>
        </section>

        <section className="section-footer">
          <h2>พร้อมเริ่มแจ้งซ่อมด้วย UI ที่เข้าใจง่าย</h2>
          <p>กดปุ่มด้านล่าง แล้วเริ่มส่งซ่อมผ่านเว็บที่ออกแบบมาเพื่อผู้ใช้มือถือ</p>
          <a href="#request" className="button button-primary button-large">
            แจ้งซ่อมอุปกรณ์
          </a>
        </section>
      </main>
    </div>
  );
}
