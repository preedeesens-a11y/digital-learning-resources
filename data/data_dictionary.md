# Data Dictionary - sales_sample.csv

| Field | Type | Description | Example |
|---|---|---|---|
| `date` | Date (YYYY-MM-DD) | วันที่ทำรายการ | 2026-01-01 |
| `order_id` | Text | รหัสรายการขาย | ORD-2026-001 |
| `branch` | Text | สาขาจำลอง | เมืองสระบุรี |
| `product` | Text | ชื่อสินค้า | สมุดโน้ต |
| `category` | Text | หมวดหมู่สินค้า | เครื่องเขียน |
| `quantity` | Integer | จำนวนหน่วยที่ขาย | 2 |
| `unit_price` | Number | ราคาต่อหน่วย (บาท) | 35 |
| `total` | Number | ยอดขายรวม (บาท) = quantity × unit_price | 70 |

**หมายเหตุ:** ข้อมูลทั้งหมดเป็นข้อมูลสมมติที่สร้างขึ้นเพื่อการเรียนรู้ ไม่ใช่ข้อมูลธุรกรรมจริง
