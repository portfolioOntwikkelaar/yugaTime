#  Yuga Time Engine

A visual **cosmic time engine** that represents Yuga cycles as a continuously moving timeline.  
The engine maps **real-world time → cosmic position**, allowing multiple interpretations of Yuga chronology.

This project is intentionally **frontend-only** and focuses on **clarity, mathematics, and symbolism** rather than dogma.

---

##  What this shows

- A **continuous timeline** (0 → 100%)
- A moving **“You Are Here”** marker driven by real time
- Different Yuga interpretations, each with its own:
  - start year
  - cycle duration
  - symbolic phases

Time flows **continuously**, not per page refresh.

---

##  Supported Yuga Models

### Traditional (Purāṇic)
- Kali Yuga duration: **432,000 years**
- Start: **3102 BCE**
- Humanity currently resides in the **very early phase** (~1%)

### Sri Yukteswar
- Full Yuga cycle: **24,000 years**
- Kali Yuga ended ~1700 CE
- Current phase: **Ascending Dwapara**

### Modern / Symbolic
- Shortened symbolic cycle
- Interprets Yugas as **consciousness phases**
- Designed for psychological & cultural analysis

---

##  How it works (conceptually)

```text
current_position =
  (current_year − cycle_start_year) / total_cycle_duration