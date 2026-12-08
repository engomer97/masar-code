const categories = {
  "web": "تطوير الويب",
  "languages": "لغات البرمجة",
  "data": "البيانات وقواعدها",
  "mobile": "تطبيقات الجوال",
  "tools": "الأدوات والأساسيات"
};

const courses = [
  {
    "id": "html",
    "name": "HTML",
    "mark": "<>",
    "color": "#ff9c76",
    "category": "web",
    "description": "هيكل صفحات الويب",
    "lessons": [
      {
        "title": "عناوين وفقرات وروابط",
        "body": "استخدم العناصر الدلالية لوصف وظيفة المحتوى. يضم عنصر main المحتوى الرئيسي، ويمثّل h1 عنوانه، بينما تربط السمة href الرابط بوجهته.",
        "code": "<main>\n  <h1>مكتبتي</h1>\n  <p>قائمة الكتب المفضلة.</p>\n  <a href=\"books.html\">الكتب</a>\n</main>",
        "quiz": {
          "question": "أي سمة تحدّد وجهة الرابط؟",
          "options": [
            "href",
            "class",
            "lang"
          ],
          "correct": "href"
        }
      },
      {
        "title": "اتجاه الصفحة",
        "body": "عرّف لغة المحتوى باستخدام lang، واضبط اتجاه الكتابة باستخدام dir. في صفحة عربية، ضع القيمتين على عنصر html لتشمل الصفحة كلها.",
        "code": "<html lang=\"ar\" dir=\"rtl\">\n  <!-- محتوى الصفحة -->\n</html>"
      },
      {
        "title": "الصور والنص البديل",
        "body": "تعرض img الصورة من عنوان src. اكتب وصف وظيفتها في alt إذا كانت تنقل معلومة. تحديد العرض والارتفاع يحجز مساحة للصورة قبل وصولها.",
        "code": "<img src=\"map.png\" alt=\"طريق المشي من المحطة إلى المكتبة\" width=\"640\" height=\"360\">",
        "exercise": "أضف صورة تعليمية واختبر هل ينقل وصفها المعلومة عند غياب الصورة."
      },
      {
        "title": "النماذج وحقول الإدخال",
        "body": "يربط تطابق for وid تسمية الحقل به. تحدد name مفتاح القيمة عند الإرسال، وتمنع required إرسال نموذج فارغ.",
        "code": "<form method=\"get\">\n  <label for=\"topic\">الموضوع</label>\n  <input id=\"topic\" name=\"topic\" required>\n  <button type=\"submit\">بحث</button>\n</form>",
        "exercise": "أضف حقلًا من نوع email وتحقّق من أن المتصفح يرفض عنوانًا بلا علامة @."
      },
      {
        "title": "الجداول والرؤوس",
        "body": "يصف caption غرض الجدول. استخدم th لرؤوس البيانات مع scope لربط الرأس بعمود أو صف. يسهّل هذا قراءة الجدول باستخدام قارئ الشاشة.",
        "code": "<table>\n  <caption>مواعيد الدروس</caption>\n  <tr><th scope=\"col\">اليوم</th><th scope=\"col\">المسار</th></tr>\n  <tr><td>الأحد</td><td>HTML</td></tr>\n</table>",
        "exercise": "أضف صفًا ثانيًا وعمودًا للوقت مع رأس مناسب."
      }
    ]
  },
  {
    "id": "css",
    "name": "CSS",
    "mark": "#",
    "color": "#93aaff",
    "category": "web",
    "description": "تنسيق صفحات الويب",
    "lessons": [
      {
        "title": "المحدّدات والخصائص",
        "body": "تتألف القاعدة من محدّد يختار العناصر وخصائص تغيّر مظهرها. النقطة قبل اسم الصنف تستهدف عناصر تحمل هذا الصنف.",
        "code": ".notice {\n  color: #d6fce8;\n  background: #18352d;\n  padding: 1rem;\n}",
        "quiz": {
          "question": "أي محدّد يختار العناصر ذات الصنف notice؟",
          "options": [
            "#notice",
            "notice",
            ".notice"
          ],
          "correct": ".notice"
        }
      },
      {
        "title": "شبكات مرنة",
        "body": "تُنشئ Grid أعمدة وصفوفًا. في المثال تمتلئ المساحة بأعمدة مرنة، ويتغيّر عددها مع عرض الحاوية.",
        "code": ".cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));\n  gap: 1rem;\n}"
      },
      {
        "title": "الصندوق والمسافات",
        "body": "يحيط padding بالمحتوى من الداخل، وتفصل margin العنصر عمّا حوله. مع border-box يكون العرض المعلن شاملًا للحواف والحشو.",
        "code": ".note {\n  box-sizing: border-box;\n  width: min(100%, 24rem);\n  padding: 1rem;\n  margin-block: 1rem;\n  border: 1px solid currentColor;\n}",
        "exercise": "غيّر الحشو إلى 2rem وراقب بقاء عرض البطاقة الإجمالي ثابتًا."
      },
      {
        "title": "توزيع العناصر باستخدام Flexbox",
        "body": "يجعل display: flex الأب مسؤولًا عن ترتيب أبنائه. افصلهم بـ gap واسمح بالتفافهم مع flex-wrap.",
        "code": ".tools {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: .75rem;\n}",
        "exercise": "أضف ستة أزرار وضيّق النافذة حتى ينتقل بعضها إلى الصف التالي."
      },
      {
        "title": "استعلامات الوسائط والحركة",
        "body": "غيّر التخطيط حسب المساحة المتاحة. يتيح prefers-reduced-motion تقليل الحركة عندما يطلب المستخدم ذلك من إعدادات جهازه.",
        "code": ".layout { display: block; }\n@media (min-width: 50rem) {\n  .layout { display: grid; grid-template-columns: 16rem 1fr; }\n}\n@media (prefers-reduced-motion: reduce) {\n  .menu { transition: none; }\n}",
        "exercise": "قارن التخطيط بعرضي 360 و1024 بكسل."
      }
    ]
  },
  {
    "id": "js",
    "name": "JavaScript",
    "mark": "JS",
    "color": "#f3d667",
    "category": "web",
    "description": "التفاعل في صفحات الويب",
    "lessons": [
      {
        "title": "الدوال وإرجاع القيم",
        "body": "تستقبل الدالة مدخلات ويمكنها إرجاع قيمة باستخدام return. استدعِ الدالة باسمها وأرسل القيم بين القوسين.",
        "code": "function total(price, quantity) {\n  return price * quantity;\n}\nconsole.log(total(7, 3)); // 21",
        "quiz": {
          "question": "ما ناتج هذا المثال؟",
          "options": [
            "73",
            "21",
            "10"
          ],
          "correct": "21"
        }
      },
      {
        "title": "أحداث النقر",
        "body": "تتيح addEventListener تنفيذ دالة عند حدوث تفاعل. يغيّر هذا المثال نص الزر عند النقر عليه، بافتراض وجوده في الصفحة.",
        "code": "const button = document.querySelector(\"button\");\nbutton.addEventListener(\"click\", () => {\n  button.textContent = \"تم\";\n});"
      },
      {
        "title": "التحويل والتصفية",
        "body": "تختار filter العناصر التي تحقق الشرط. وتستخدم map لتحويل عناصر النتيجة إلى قيم أخرى دون تغيير المصفوفة الأصلية.",
        "code": "const orders = [{ id: 1, paid: true }, { id: 2, paid: false }];\nconst paidIds = orders.filter(order => order.paid).map(order => order.id);\nconsole.log(paidIds); // [1]",
        "exercise": "أضف طلبًا مدفوعًا برقم 3 وتوقّع شكل الناتج."
      },
      {
        "title": "تحديث الصفحة باستخدام DOM",
        "body": "تختار querySelector أول عنصر يطابق المحدّد. استخدم textContent لإدراج إدخال المستخدم كنص عادي، حتى إذا احتوى علامات HTML.",
        "code": "const input = document.querySelector(\"#nickname\");\nconst preview = document.querySelector(\"#preview\");\ninput.addEventListener(\"input\", () => {\n  preview.textContent = input.value;\n});",
        "exercise": "أنشئ حقلًا ومعاينة بالمعرّفين المذكورين وجرّب كتابة <b> كنص."
      },
      {
        "title": "الطلبات غير المتزامنة",
        "body": "انتظر الاستجابة باستخدام await، ثم افحص ok قبل قراءة JSON. يعالج catch فشل الاتصال أو الرد غير الناجح أو البيانات التالفة. شغّل المثال عبر خادم محلي وضع items.json بجوار الصفحة.",
        "code": "async function loadItems() {\n  try {\n    const response = await fetch(\"./items.json\");\n    if (!response.ok) throw new Error(String(response.status));\n    console.log(await response.json());\n  } catch (error) {\n    console.warn(\"تعذّر التحميل:\", error.message);\n  }\n}\nloadItems();",
        "exercise": "أنشئ items.json ثم غيّر اسم الملف لتجربة مسار الخطأ."
      },
      {
        "title": "مشروع قائمة مهام",
        "body": "افصل البيانات عن عرضها. تخزّن localStorage نصًا يعاد قراءته في المتصفح نفسه. افترض وجود قائمة بالمعرّف tasks وأضف إليها المهام كنص.",
        "code": "const list = document.querySelector(\"#tasks\");\nconst tasks = JSON.parse(localStorage.getItem(\"tasks\") ?? \"[]\");\nfunction addTask(title) {\n  tasks.push(title);\n  localStorage.setItem(\"tasks\", JSON.stringify(tasks));\n  render();\n}\nfunction render() {\n  list.replaceChildren(...tasks.map(title => {\n    const row = document.createElement(\"li\");\n    row.textContent = title;\n    return row;\n  }));\n}\nrender();",
        "exercise": "اربط addTask بنموذج وأضف مهمة ثم أعد فتح الصفحة للتحقق من حفظها."
      }
    ]
  },
  {
    "id": "python",
    "name": "Python",
    "mark": "Py",
    "color": "#86b8ff",
    "category": "languages",
    "description": "برمجة عامة وتحليل البيانات",
    "lessons": [
      {
        "title": "القوائم والحلقات",
        "body": "تحتفظ القائمة بعناصر مرتبة. تمرّ حلقة for على كل عنصر، وتحدّد المسافة البادئة التعليمات التي تتكرّر.",
        "code": "prices = [12, 6, 9]\nfor price in prices:\n    print(price * 2)",
        "quiz": {
          "question": "كم سطرًا يطبع المثال؟",
          "options": [
            "ثلاثة",
            "سطر واحد",
            "ستة"
          ],
          "correct": "ثلاثة"
        }
      },
      {
        "title": "كتابة الدوال",
        "body": "استخدم def لتعريف الدالة وreturn لإرجاع النتيجة. للقيمة الناتجة استخدامات متعددة، منها تخزينها في متغير.",
        "code": "def area(width, height):\n    return width * height\n\nresult = area(4, 5)\nprint(result)"
      },
      {
        "title": "الشروط وحالات الحدود",
        "body": "تُفحص الشروط بالترتيب. اكتب حالات الحدود صراحة حتى تعرف ما ستفعله الدالة عند القيمة الدنيا أو القصوى.",
        "code": "def status(score):\n    if not 0 <= score <= 100:\n        return \"invalid\"\n    if score >= 60:\n        return \"pass\"\n    return \"retry\"\n\nprint(status(60))",
        "exercise": "اختبر الدالة باستخدام 59 و60 و100 و101."
      },
      {
        "title": "القواميس وعدّ العناصر",
        "body": "يربط القاموس كل مفتاح بقيمة. ترجع get قيمة افتراضية للمفتاح غير الموجود، ويمكن استخدامها لبدء العد من الصفر.",
        "code": "topics = [\"web\", \"data\", \"web\"]\ncounts = {}\nfor topic in topics:\n    counts[topic] = counts.get(topic, 0) + 1\nprint(counts)",
        "exercise": "أضف تصنيفًا جديدًا وثلاثة عناصر منه وتحقق من قيمة عدّاده."
      },
      {
        "title": "الاستثناءات وتحويل النصوص",
        "body": "قد يفشل تحويل نص إلى عدد. التقط ValueError حول التحويل واترك بقية الدالة تتعامل مع العدد عند نجاحه.",
        "code": "def parse_quantity(raw):\n    try:\n        return int(raw)\n    except ValueError:\n        return None\n\nprint(parse_quantity(\"12\"))\nprint(parse_quantity(\"twelve\"))",
        "exercise": "وسّع الدالة لرفض الأعداد السالبة وجرّب \"-1\" و\"0\" و\"3\"."
      },
      {
        "title": "قراءة JSON وكتابته",
        "body": "تغلق with الملف عند مغادرة الكتلة. يحدد encoding ترميز النص. يتيح ensure_ascii=False قراءة الحروف العربية مباشرة من الملف.",
        "code": "import json\n\nwith open(\"notes.json\", \"w\", encoding=\"utf-8\") as file:\n    json.dump([{\"title\": \"مراجعة بايثون\"}], file, ensure_ascii=False, indent=2)\nwith open(\"notes.json\", encoding=\"utf-8\") as file:\n    print(json.load(file))",
        "exercise": "أضف ملاحظة ثانية وشاهد البيانات بعد إعادة القراءة."
      }
    ]
  },
  {
    "id": "sql",
    "name": "SQL",
    "mark": "SQL",
    "color": "#d8a1f8",
    "category": "data",
    "description": "استعلامات قواعد البيانات",
    "lessons": [
      {
        "title": "اختيار الصفوف وتصفيتها",
        "body": "تحدّد SELECT الأعمدة المطلوبة، وتحدّد FROM الجدول، وتستبعد WHERE الصفوف التي لا تستوفي الشرط.",
        "code": "SELECT title, price\nFROM books\nWHERE price <= 100;",
        "quiz": {
          "question": "أي كلمة تضيف شرطًا على الصفوف؟",
          "options": [
            "FROM",
            "SELECT",
            "WHERE"
          ],
          "correct": "WHERE"
        }
      },
      {
        "title": "ترتيب النتائج",
        "body": "استخدم ORDER BY لترتيب الصفوف. يضع DESC القيم الأكبر أولًا، ثم يُستخدم العمود التالي لكسر التعادل.",
        "code": "SELECT title, price\nFROM books\nORDER BY price DESC, title ASC;"
      },
      {
        "title": "ربط جدولين",
        "body": "تطابق JOIN الصفوف وفق الشرط بعد ON. يحتفظ LEFT JOIN بكل صف من الجدول الأيسر، ويعطي NULL لأعمدة الصف المقابل الغائب.",
        "code": "SELECT members.name, loans.book_id\nFROM members\nLEFT JOIN loans ON loans.member_id = members.id;",
        "exercise": "أضف عضوًا بلا إعارات وتوقّع قيمة book_id في صفه."
      },
      {
        "title": "التجميع بعد الحساب",
        "body": "تُكوّن GROUP BY مجموعة لكل تصنيف وتعدّ COUNT سجلاته. تطبق HAVING شرطًا على نتيجة التجميع؛ وتعمل WHERE على الصفوف قبله.",
        "code": "SELECT category, COUNT(*) AS item_count\nFROM books\nGROUP BY category\nHAVING COUNT(*) >= 3;",
        "exercise": "غيّر الحد من ثلاثة إلى خمسة وحدّد التصنيفات التي ستختفي."
      },
      {
        "title": "القيود عند إنشاء الجداول",
        "body": "يمنع NOT NULL غياب القيمة. تقيّد CHECK القيم المسموحة، ويعرّف PRIMARY KEY الصف بشكل فريد.",
        "code": "CREATE TABLE stock (\n  id INTEGER PRIMARY KEY,\n  title VARCHAR(120) NOT NULL,\n  quantity INTEGER NOT NULL CHECK (quantity >= 0)\n);",
        "exercise": "حاول إضافة كمية سالبة ثم جرّب الكمية صفرًا."
      }
    ]
  },
  {
    "id": "java",
    "name": "Java",
    "mark": "Ja",
    "color": "#f2a88d",
    "category": "languages",
    "description": "تطبيقات وبرمجة كائنية",
    "lessons": [
      {
        "title": "الأنواع والدوال",
        "body": "يُكتب نوع كل معامل ونوع القيمة المرجعة عند تعريف الدالة. يمكن استدعاء الدالة الساكنة من main في الصنف نفسه.",
        "code": "class Main {\n  static int square(int n) { return n * n; }\n  public static void main(String[] args) {\n    System.out.println(square(6));\n  }\n}",
        "quiz": {
          "question": "ما نوع القيمة التي ترجعها square؟",
          "options": [
            "boolean",
            "int",
            "String"
          ],
          "correct": "int"
        }
      },
      {
        "title": "الأصناف وتغليف البيانات",
        "body": "ضع حالة الكائن في حقول خاصة ووفّر دوالًا تضبط الوصول إليها. في المثال لكل عدّاد قيمة مستقلة تبدأ من صفر.",
        "code": "class Counter {\n  private int value;\n  void increment() { value++; }\n  int current() { return value; }\n}",
        "exercise": "أضف دالة تعيد العداد إلى الصفر وأنشئ عدّادين مستقلين."
      },
      {
        "title": "القوائم ذات الأنواع",
        "body": "تصف List<String> قائمة نصوص. يتيح ArrayList عمليات الإضافة والحذف؛ وتعيد get العنصر عند فهرس يبدأ من الصفر.",
        "code": "import java.util.ArrayList;\nimport java.util.List;\nclass Main {\n  public static void main(String[] args) {\n    List<String> modules = new ArrayList<>();\n    modules.add(\"HTML\");\n    modules.add(\"Java\");\n    System.out.println(modules.get(0));\n  }\n}",
        "exercise": "أضف عنصرًا ثالثًا واطبع حجم القائمة باستخدام size."
      }
    ]
  },
  {
    "id": "c",
    "name": "C",
    "mark": "C",
    "color": "#91aafa",
    "category": "languages",
    "description": "أساسيات البرمجة القريبة من العتاد",
    "lessons": [
      {
        "title": "المتغيرات والطباعة",
        "body": "عرّف المتغيّر بنوع يناسب قيمته. يضع printf عددًا صحيحًا مكان الرمز %d عند تنسيق النص.",
        "code": "#include <stdio.h>\nint main(void) {\n    int count = 8;\n    printf(\"%d\\n\", count);\n    return 0;\n}",
        "quiz": {
          "question": "أي رمز يطبع قيمة int؟",
          "options": [
            "%d",
            "%s",
            "%f"
          ],
          "correct": "%d"
        }
      },
      {
        "title": "المصفوفات وحدودها",
        "body": "تخزن المصفوفة عناصر من نوع واحد بترتيب ثابت. احسب طول مصفوفة محلية من حجمها الكلي مقسومًا على حجم عنصر، وتوقّف قبل الوصول إلى فهرس يساوي طولها.",
        "code": "#include <stdio.h>\nint main(void) {\n  int hours[] = {3, 4, 6};\n  size_t count = sizeof hours / sizeof hours[0];\n  int sum = 0;\n  for (size_t i = 0; i < count; ++i) sum += hours[i];\n  printf(\"%d\", sum);\n}",
        "exercise": "أضف عنصرًا إلى القائمة وتحقّق من مجموع القيم الجديد."
      },
      {
        "title": "المؤشرات وتعديل قيمة عبر عنوانها",
        "body": "يعيد & عنوان القيمة، ويتيح * الوصول إلى القيمة عبر المؤشر. تمرّر الدالة عنوانًا صالحًا عندما تريد تعديل متغيّر يملكه المستدعي.",
        "code": "#include <stdio.h>\nvoid increment(int *value) { ++*value; }\nint main(void) {\n  int visits = 2;\n  increment(&visits);\n  printf(\"%d\", visits);\n}",
        "exercise": "عدّل الدالة لتضيف مقدارًا يُمرّر كمعامل ثانٍ."
      }
    ]
  },
  {
    "id": "cpp",
    "name": "C++",
    "mark": "C++",
    "color": "#8ba9f5",
    "category": "languages",
    "description": "برامج عالية الأداء",
    "lessons": [
      {
        "title": "الحاويات والتكرار",
        "body": "تسمح std::vector بتخزين تسلسل قابل لتغيير حجمه. تمرّ حلقة النطاق على كل عنصر بالتتابع.",
        "code": "#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> ids{2, 4, 6};\n    for (int id : ids) std::cout << id << '\\n';\n}",
        "quiz": {
          "question": "ما نوع العناصر في ids؟",
          "options": [
            "bool",
            "string",
            "int"
          ],
          "correct": "int"
        }
      },
      {
        "title": "تمرير الكائنات كمرجع",
        "body": "تُتيح & استقبال مرجع إلى الكائن بدل نسخ محتواه. يضمن const عدم تعديل الحاوية عبر المرجع؛ وهذا ملائم لحساب إحصاءات عن قائمة كبيرة.",
        "code": "#include <iostream>\n#include <vector>\nint sum(const std::vector<int>& values) {\n  int total = 0;\n  for (int value : values) total += value;\n  return total;\n}\nint main() { std::cout << sum({3, 7, 10}); }",
        "exercise": "اكتب دالة تحسب عدد القيم الموجبة دون تعديل القائمة."
      },
      {
        "title": "خرائط المفاتيح والقيم",
        "body": "تجمع map القيم تحت مفاتيح مرتّبة. القراءة باستخدام [] تُنشئ مفتاحًا إذا غاب، وهو سلوك مفيد عند بدء العدّ من الصفر.",
        "code": "#include <map>\n#include <string>\nint main() {\n  std::map<std::string, int> visits;\n  ++visits[\"home\"];\n  ++visits[\"catalog\"];\n  ++visits[\"home\"];\n}",
        "exercise": "أضف عدّادًا لصفحة جديدة واستخدم at لقراءة قيمة مفتاح موجود."
      }
    ]
  },
  {
    "id": "cs",
    "name": "C#",
    "mark": "C#",
    "color": "#c7a4ff",
    "category": "languages",
    "description": "تطبيقات .NET والألعاب",
    "lessons": [
      {
        "title": "الأنواع والاستيفاء النصي",
        "body": "تُدخل السلسلة الاستيفائية القيم داخل النص. أضف علامة الدولار قبل علامات الاقتباس واكتب التعبير بين أقواس معقوفة.",
        "code": "int score = 9;\nSystem.Console.WriteLine($\"Score: {score}\");",
        "quiz": {
          "question": "ما النص الناتج؟",
          "options": [
            "Score: {score}",
            "Score: 9",
            "Score: score"
          ],
          "correct": "Score: 9"
        }
      },
      {
        "title": "المجموعات والاستعلام باستخدام LINQ",
        "body": "تعيد Where العناصر الموافقة للشرط، ثم تحول Select كل عنصر إلى قيمة جديدة. تعدّد الحلقة القيم المطلوبة بعد تقييم الاستعلام.",
        "code": "using System;\nusing System.Linq;\nint[] marks = { 4, 8, 10 };\nvar doubled = marks.Where(mark => mark >= 8).Select(mark => mark * 2);\nforeach (int value in doubled) Console.WriteLine(value);",
        "exercise": "بدّل الشرط لتختار العلامات الأقل من 8 وتحقّق من الناتج."
      }
    ]
  },
  {
    "id": "php",
    "name": "PHP",
    "mark": "PHP",
    "color": "#aaaafa",
    "category": "web",
    "description": "برمجة خوادم الويب",
    "lessons": [
      {
        "title": "المتغيرات وتجميع النصوص",
        "body": "تبدأ أسماء المتغيرات بعلامة الدولار. تجمع النقطة سلسلتين في سلسلة واحدة، وتعرض echo النتيجة.",
        "code": "<?php\n$name = \"Nour\";\necho \"Hello, \" . $name;\n?>",
        "quiz": {
          "question": "أي رمز يجمع النصوص؟",
          "options": [
            ".",
            "+",
            "&"
          ],
          "correct": "."
        }
      },
      {
        "title": "معالجة مدخلات النموذج",
        "body": "تقرأ المتغيرات المرسلة بطريقة GET من المصفوفة $_GET. تحقّق من نوع المدخل ثم رمّزه عند عرضه داخل HTML، حتى يعامله المتصفح كنص.",
        "code": "<?php\n$raw = $_GET[\"q\"] ?? \"\";\n$query = is_string($raw) ? trim($raw) : \"\";\necho htmlspecialchars($query, ENT_QUOTES | ENT_SUBSTITUTE, \"UTF-8\");\n?>",
        "exercise": "اعرض قيمة افتراضية عندما يكون النص فارغًا."
      }
    ]
  },
  {
    "id": "react",
    "name": "React",
    "mark": "Re",
    "color": "#81dafa",
    "category": "web",
    "description": "واجهات ويب من مكوّنات قابلة لإعادة الاستخدام",
    "lessons": [
      {
        "title": "المكونات وخصائصها",
        "body": "يمثّل المكوّن جزءًا من الواجهة. يستقبل الخصائص ويعيد JSX، ويمكن استخدام المكوّن نفسه بقيم مختلفة.",
        "code": "function Welcome({ name }) {\n  return <h2>Hello, {name}</h2>;\n}\n\nexport default function App() {\n  return <Welcome name=\"Nour\" />;\n}",
        "quiz": {
          "question": "ما اسم الخاصية الممرّرة؟",
          "options": [
            "Welcome",
            "App",
            "name"
          ],
          "correct": "name"
        }
      },
      {
        "title": "إدارة الحالة",
        "body": "تعيد useState القيمة الحالية ودالة تحديثها. عندما يعتمد التحديث على القيمة السابقة مرّر دالة إلى محدّث الحالة. يعيد React رسم الجزء المعتمد على الحالة بعد التحديث.",
        "code": "import { useState } from \"react\";\nexport default function Counter() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(n => n + 1)}>{count}</button>;\n}",
        "exercise": "أضف زرًا ثانيًا يعيد قيمة العدّاد إلى الصفر."
      },
      {
        "title": "عرض القوائم",
        "body": "حوّل البيانات إلى عناصر بـ map. اختر مفتاحًا ثابتًا لكل عنصر، مثل المعرّف المخزّن في البيانات، حتى يتتبع React العنصر عند تغيير ترتيب القائمة.",
        "code": "export default function TopicList({ topics }) {\n  return <ul>{topics.map(topic => <li key={topic.id}>{topic.name}</li>)}</ul>;\n}",
        "exercise": "مرّر عناصر بمعرّفات ثابتة وبدّل ترتيبها للتحقق من تحديث العرض."
      }
    ]
  },
  {
    "id": "typescript",
    "name": "TypeScript",
    "mark": "TS",
    "color": "#87baff",
    "category": "web",
    "description": "JavaScript مع التحقق من الأنواع",
    "lessons": [
      {
        "title": "تحديد أنواع الدوال",
        "body": "تصف الأنواع القيم المقبولة ويمكنها كشف أخطاء قبل تشغيل البرنامج. في المثال تقبل الدالة عددين وتُرجع عددًا.",
        "code": "function area(w: number, h: number): number {\n  return w * h;\n}\nconsole.log(area(3, 4));",
        "quiz": {
          "question": "ما الوسيط الذي يرفضه التحقق من النوع؟",
          "options": [
            "العدد 0",
            "النص \"3\"",
            "العدد 3"
          ],
          "correct": "النص \"3\""
        }
      },
      {
        "title": "اتحاد الأنواع والتحقق",
        "body": "استخدم الاتحاد لوصف أكثر من نوع مسموح. تتيح typeof تضييق النوع داخل الشرط، بحيث تنادي الدالة المناسبة للقيمة.",
        "code": "function label(value: string | number): string {\n  return typeof value === \"number\" ? value.toFixed(1) : value.trim();\n}\nconsole.log(label(7));",
        "exercise": "أضف حالة boolean وأعد \"نعم\" أو \"لا\" عند استقبالها."
      }
    ]
  },
  {
    "id": "go",
    "name": "Go",
    "mark": "Go",
    "color": "#78dfff",
    "category": "languages",
    "description": "تطبيقات الشبكات والخوادم",
    "lessons": [
      {
        "title": "التعريف المختصر",
        "body": "يعرّف الرمز := متغيرًا محليًا ويستنتج نوعه من القيمة. تُستخدم الحزمة fmt للطباعة.",
        "code": "package main\nimport \"fmt\"\nfunc main() {\n    count := 4\n    fmt.Println(count * 3)\n}",
        "quiz": {
          "question": "ما ناتج الطباعة؟",
          "options": [
            "12",
            "7",
            "43"
          ],
          "correct": "12"
        }
      },
      {
        "title": "إرجاع القيمة والخطأ",
        "body": "تُرجع دوال كثيرة نتيجتين: قيمة وخطأ. افحص err أولًا، ثم استخدم القيمة عند نجاح العملية.",
        "code": "package main\nimport (\"fmt\"; \"strconv\")\nfunc main() {\n  count, err := strconv.Atoi(\"12\")\n  if err != nil { fmt.Println(err); return }\n  fmt.Println(count * 2)\n}",
        "exercise": "بدّل \"12\" بحروف وتحقّق من تنفيذ فرع الخطأ."
      }
    ]
  },
  {
    "id": "rust",
    "name": "Rust",
    "mark": "Rs",
    "color": "#f3a784",
    "category": "languages",
    "description": "برمجة آمنة للذاكرة",
    "lessons": [
      {
        "title": "المتغيرات وقابلية التعديل",
        "body": "تكون ارتباطات let غير قابلة للتعديل افتراضيًا. يسمح let mut بتغيير القيمة المرتبطة بالاسم.",
        "code": "fn main() {\n    let mut score = 4;\n    score += 1;\n    println!(\"{score}\");\n}",
        "quiz": {
          "question": "أي كلمة تسمح بتعديل score؟",
          "options": [
            "fn",
            "let وحدها",
            "mut"
          ],
          "correct": "mut"
        }
      },
      {
        "title": "الاقتراض بدل نقل الملكية",
        "body": "تستطيع الدالة قراءة قيمة يملكها المستدعي عبر مرجع مشترك. استقبل &str لقراءة نص، فيبقى مالك String قادرًا على استخدامه بعد الاستدعاء.",
        "code": "fn length(text: &str) -> usize {\n    text.chars().count()\n}\nfn main() {\n    let name = String::from(\"نور\");\n    println!(\"{}: {}\", name, length(&name));\n}",
        "exercise": "جرّب حرفًا غير لاتيني وقارن chars().count() مع len() الذي يعد البايتات."
      }
    ]
  },
  {
    "id": "kotlin",
    "name": "Kotlin",
    "mark": "Kt",
    "color": "#d8a5fa",
    "category": "mobile",
    "description": "تطبيقات أندرويد وبرمجة JVM",
    "lessons": [
      {
        "title": "الفرق بين val وvar",
        "body": "عرّف القيمة بـ val عندما لا تحتاج إلى إعادة إسنادها، وبـ var عندما تحتاج إلى تغيير القيمة المرتبطة بالاسم.",
        "code": "fun main() {\n    val step = 2\n    var total = 5\n    total += step\n    println(total)\n}",
        "quiz": {
          "question": "أي متغير يمكن إعادة إسناده؟",
          "options": [
            "كلاهما",
            "total",
            "step"
          ],
          "correct": "total"
        }
      },
      {
        "title": "الأنواع القابلة للعدم",
        "body": "تسمح علامة ? بأن تحمل القيمة null. يستدعي ?. الخاصية عند وجود القيمة، ويتيح ?: اختيار بديل عند غيابها.",
        "code": "fun label(name: String?): String {\n    return name?.trim()?.takeIf { it.isNotEmpty() } ?: \"Guest\"\n}\nfun main() { println(label(null)) }",
        "exercise": "اختبر الدالة بنص فيه مسافات فقط ثم باسم محاط بمسافات."
      }
    ]
  },
  {
    "id": "swift",
    "name": "Swift",
    "mark": "Sw",
    "color": "#ff9c7e",
    "category": "mobile",
    "description": "تطبيقات أنظمة Apple",
    "lessons": [
      {
        "title": "القيم الاختيارية",
        "body": "يمكن لقيمة Optional أن تحمل قيمة أو تكون nil. يوفّر العامل ?? قيمة افتراضية عند غياب القيمة.",
        "code": "let nickname: String? = nil\nprint(nickname ?? \"Guest\")",
        "quiz": {
          "question": "ما ناتج الطباعة؟",
          "options": [
            "Guest",
            "nil",
            "nickname"
          ],
          "correct": "Guest"
        }
      },
      {
        "title": "التكرار والتصفية",
        "body": "تُعيد filter العناصر التي يطابق فيها التعبير شرطًا. يمثّل $0 الوسيط الأول في التعبير المختصر. تُعيد sorted ترتيبًا جديدًا.",
        "code": "let marks = [14, 6, 10, 8]\nlet passing = marks.filter { $0 >= 10 }.sorted()\nprint(passing)",
        "exercise": "اكتب خطوة تستخدم map لإضافة نقطتين لكل علامة قبل التصنيف."
      }
    ]
  },
  {
    "id": "dart",
    "name": "Dart",
    "mark": "Da",
    "color": "#80d4f6",
    "category": "mobile",
    "description": "تطبيقات متعددة المنصات مع Flutter",
    "lessons": [
      {
        "title": "القوائم المقيّدة بنوع",
        "body": "تخزّن List مجموعة مرتبة. يمكن تحديد أن عناصرها أعداد صحيحة باستخدام النوع int.",
        "code": "void main() {\n  final items = <int>[4, 9, 16];\n  print(items.first);\n}",
        "quiz": {
          "question": "ما أول عنصر في القائمة؟",
          "options": [
            "9",
            "16",
            "4"
          ],
          "correct": "4"
        }
      },
      {
        "title": "التعامل مع Future",
        "body": "تمثّل Future نتيجة ستصل لاحقًا. انتظر قيمتها بـ await داخل دالة معلّمة بـ async. يمكن إضافة try وcatch لمعالجة فشل العملية.",
        "code": "Future<int> loadCount() async {\n  await Future<void>.delayed(const Duration(milliseconds: 50));\n  return 4;\n}\nFuture<void> main() async {\n  print(await loadCount());\n}",
        "exercise": "غيّر الدالة لتعيد نصًا وحدث نوع Future بما يناسبه."
      }
    ]
  },
  {
    "id": "r",
    "name": "R",
    "mark": "R",
    "color": "#93b8ff",
    "category": "data",
    "description": "إحصاء وتحليل البيانات",
    "lessons": [
      {
        "title": "المتجهات والمتوسط",
        "body": "تنشئ c متجهًا من القيم. تحسب mean المتوسط الحسابي بجمع القيم وقسمة المجموع على عددها.",
        "code": "times <- c(6, 12, 18)\nmean(times)",
        "quiz": {
          "question": "ما الناتج؟",
          "options": [
            "36",
            "12",
            "6"
          ],
          "correct": "12"
        }
      },
      {
        "title": "تصفية إطار البيانات",
        "body": "يجمع data.frame أعمدة متساوية الطول. يفصل الفاصل داخل [] بين الصفوف والأعمدة؛ يترك المثال موضع الأعمدة فارغًا للاحتفاظ بها كلها.",
        "code": "marks <- data.frame(name = c(\"A\", \"B\", \"C\"), score = c(6, 12, 15))\npassing <- marks[marks$score >= 10, ]\nprint(passing)",
        "exercise": "أضف عمودًا للصف الدراسي وصفِّ الطلاب حسب الدرجة والصف معًا."
      }
    ]
  },
  {
    "id": "mysql",
    "name": "MySQL",
    "mark": "My",
    "color": "#89c2fc",
    "category": "data",
    "description": "قواعد بيانات علائقية",
    "lessons": [
      {
        "title": "مفاتيح الجداول",
        "body": "يعرّف المفتاح الأساسي صفًا واحدًا بصورة فريدة. أنشئ جدولًا تُميّز فيه كل بطاقة بمعرّف مستقل.",
        "code": "CREATE TABLE members (\n  id INT PRIMARY KEY,\n  name VARCHAR(80) NOT NULL\n);",
        "quiz": {
          "question": "أي عمود هو المفتاح الأساسي؟",
          "options": [
            "id",
            "name",
            "كلاهما"
          ],
          "correct": "id"
        }
      },
      {
        "title": "الفهارس على أعمدة البحث",
        "body": "يساعد الفهرس القاعدة على الوصول إلى السجلات دون المرور على كل صف عندما يختار مخطط التنفيذ استخدامه. افحصه بـ EXPLAIN، وراعِ تكلفة تحديثه عند الكتابة.",
        "code": "CREATE INDEX members_name_idx ON members(name);\nEXPLAIN SELECT id FROM members WHERE name = 'Nour';",
        "exercise": "قارن خطة استعلام يقارن الاسم كاملًا بخطة بحث تبدأ علامته بـ %."
      }
    ]
  },
  {
    "id": "postgresql",
    "name": "PostgreSQL",
    "mark": "Pg",
    "color": "#92c6ff",
    "category": "data",
    "description": "قواعد بيانات علائقية واستعلامات متقدمة",
    "lessons": [
      {
        "title": "التجميع وعدّ الصفوف",
        "body": "تجمع GROUP BY الصفوف التي تتشارك القيمة نفسها في العمود. تحسب COUNT(*) عدد الصفوف داخل كل مجموعة.",
        "code": "SELECT category, COUNT(*) AS total\nFROM books\nGROUP BY category;",
        "quiz": {
          "question": "ماذا تمثّل total في كل صف؟",
          "options": [
            "عدد التصنيفات",
            "آخر عنوان كتاب",
            "عدد الكتب في التصنيف"
          ],
          "correct": "عدد الكتب في التصنيف"
        }
      },
      {
        "title": "المدخلات ذات التعارض",
        "body": "يسمح INSERT ... ON CONFLICT بتحديد ما سيحدث إذا تعارض الصف مع قيد فريد. يشير EXCLUDED إلى القيم التي حاول الاستعلام إدخالها.",
        "code": "CREATE TABLE settings (key text PRIMARY KEY, value text NOT NULL);\nINSERT INTO settings (key, value) VALUES ('theme', 'dark')\nON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;",
        "exercise": "نفّذ المثال مرة ثانية بقيمة light وطالع عدد الصفوف وقيمة الصف."
      }
    ]
  },
  {
    "id": "mongodb",
    "name": "MongoDB",
    "mark": "Mo",
    "color": "#86efad",
    "category": "data",
    "description": "قواعد البيانات الوثائقية",
    "lessons": [
      {
        "title": "إيجاد الوثائق",
        "body": "تخزّن MongoDB السجلات في وثائق داخل مجموعات. استعمل find مع شرط يصف الحقول المطلوبة.",
        "code": "db.books.find({ pages: { $gte: 200 } })",
        "quiz": {
          "question": "ماذا يختار الشرط؟",
          "options": [
            "كتابًا واحدًا دائمًا",
            "كتب من 200 صفحة فأكثر",
            "كتب أقل من 200 صفحة"
          ],
          "correct": "كتب من 200 صفحة فأكثر"
        }
      },
      {
        "title": "إسقاط الحقول وترتيبها",
        "body": "يحدد المعامل الثاني في find الحقول المُعادة. استبعد _id صراحة عندما لا تحتاج إليه، ورتّب النتائج قبل limit لاختيار أعلى الصفوف وفق القيمة.",
        "code": "db.books.find({}, { title: 1, pages: 1, _id: 0 })\n  .sort({ pages: -1, title: 1 })\n  .limit(3)",
        "exercise": "عدّل الاستعلام لعرض أقصر كتابين."
      }
    ]
  },
  {
    "id": "sqlite",
    "name": "SQLite",
    "mark": "Sq",
    "color": "#8fd7fd",
    "category": "data",
    "description": "قاعدة بيانات محلية داخل ملف",
    "lessons": [
      {
        "title": "الترتيب وحدّ النتائج",
        "body": "تخزّن SQLite البيانات في ملف يمكن للتطبيق التعامل معه مباشرة. تحدّ LIMIT من عدد الصفوف المرجعة.",
        "code": "SELECT name, score\nFROM players\nORDER BY score DESC\nLIMIT 5;",
        "quiz": {
          "question": "ما أقصى عدد للنتائج؟",
          "options": [
            "5",
            "10",
            "عدد الصفوف دائمًا"
          ],
          "correct": "5"
        }
      },
      {
        "title": "المعاملات في عمليات الكتابة",
        "body": "تجمع المعاملة تغييرات مترابطة. تجعل COMMIT جميعها دائمة بعد نجاحها، بينما تتراجع ROLLBACK عن التغييرات داخل المعاملة قبل تثبيتها.",
        "code": "BEGIN;\nUPDATE players SET score = score - 2 WHERE id = 1;\nUPDATE players SET score = score + 2 WHERE id = 2;\nCOMMIT;",
        "exercise": "نفّذ على قاعدة تجريبية ثم أعد التجربة باستخدام ROLLBACK وقارن القيم."
      }
    ]
  },
  {
    "id": "numpy",
    "name": "NumPy",
    "mark": "Np",
    "color": "#8bc9ff",
    "category": "data",
    "description": "حسابات رقمية بمصفوفات Python",
    "lessons": [
      {
        "title": "عمليات على عناصر المصفوفة",
        "body": "يسرّع ndarray التعامل مع المصفوفات. عند ضرب المصفوفة في عدد، تُضرب كل قيمة في هذا العدد.",
        "code": "import numpy as np\npoints = np.array([1, 3, 5])\nprint(points * 2)",
        "quiz": {
          "question": "ما القيم الناتجة؟",
          "options": [
            "1، 3، 5، 2",
            "9",
            "2، 6، 10"
          ],
          "correct": "2، 6، 10"
        }
      },
      {
        "title": "أبعاد المصفوفة وحساب المحاور",
        "body": "يعرض shape عدد العناصر على كل محور. في مصفوفة ثنائية الأبعاد تطوي sum على axis=0 الصفوف وتترك ناتجًا لكل عمود.",
        "code": "import numpy as np\nmarks = np.array([[2, 4], [5, 7], [1, 3]])\nprint(marks.shape)\nprint(marks.sum(axis=0))",
        "exercise": "احسب المجموع على axis=1 وفسّر عدد القيم في الناتج."
      }
    ]
  },
  {
    "id": "pandas",
    "name": "Pandas",
    "mark": "Pd",
    "color": "#cfacff",
    "category": "data",
    "description": "تنظيم البيانات الجدولية في Python",
    "lessons": [
      {
        "title": "تصفية الجدول",
        "body": "يمثّل DataFrame جدولًا بعناوين أعمدة. ينتج تعبير المقارنة شرطًا مستقلًا لكل صف، ويمكن استعماله لاختيار الصفوف المطلوبة.",
        "code": "import pandas as pd\nscores = pd.DataFrame({\"score\": [7, 11, 13]})\nprint(scores[scores[\"score\"] >= 10])",
        "quiz": {
          "question": "كم صفًا يبقى بعد التصفية؟",
          "options": [
            "ثلاثة صفوف",
            "صفّان",
            "صف واحد"
          ],
          "correct": "صفّان"
        }
      },
      {
        "title": "التجميع حسب التصنيف",
        "body": "تجمع groupby الصفوف ذات المفتاح نفسه. اختر عمودًا للحساب ثم طبّق mean لتحصل على متوسط مستقل لكل مجموعة.",
        "code": "import pandas as pd\nmarks = pd.DataFrame({\"group\": [\"A\", \"A\", \"B\"], \"score\": [6, 10, 12]})\nprint(marks.groupby(\"group\")[\"score\"].mean())",
        "exercise": "أضف صفًا جديدًا للمجموعة B وقارن متوسطها قبل الإضافة وبعدها."
      }
    ]
  },
  {
    "id": "scipy",
    "name": "SciPy",
    "mark": "Sc",
    "color": "#a0bcff",
    "category": "data",
    "description": "أدوات Python للحساب العلمي",
    "lessons": [
      {
        "title": "حساب البعد الإقليدي",
        "body": "تقدّم scipy.spatial أدوات للمسافات. المسافة الإقليدية في بُعدين هي طول الخط المستقيم بين النقطتين.",
        "code": "from scipy.spatial.distance import euclidean\nprint(euclidean([0, 0], [3, 4]))",
        "quiz": {
          "question": "ما المسافة الناتجة؟",
          "options": [
            "5",
            "7",
            "25"
          ],
          "correct": "5"
        }
      },
      {
        "title": "اختبار المتوسط",
        "body": "يختبر ttest_1samp فرضية أن متوسط مجتمع العينة يساوي قيمة معيّنة. استخدمه لعينة مستقلة واستعن بسياق الدراسة لتفسير قيمة p وحجم الفرق.",
        "code": "from scipy.stats import ttest_1samp\nresult = ttest_1samp([9, 10, 11, 12, 13], popmean=10)\nprint(result.statistic, result.pvalue)",
        "exercise": "بدّل المتوسط المرجعي بـ 11 ولاحظ تغير إحصائية الاختبار."
      }
    ]
  },
  {
    "id": "nodejs",
    "name": "Node.js",
    "mark": "Nd",
    "color": "#91eaa5",
    "category": "web",
    "description": "تشغيل JavaScript خارج المتصفح",
    "lessons": [
      {
        "title": "قراءة ملف محلي",
        "body": "يوفّر Node.js وحدات لنظام الملفات. تُعيد readFile محتوى الملف، ويسمح اختيار utf8 بالتعامل معه كنص.",
        "code": "import { readFile } from \"node:fs/promises\";\nconst notes = await readFile(\"notes.txt\", \"utf8\");\nconsole.log(notes);",
        "quiz": {
          "question": "ما وظيفة utf8 هنا؟",
          "options": [
            "تحديد حجم الملف",
            "إنشاء ملف جديد",
            "فك ترميز الملف كنص"
          ],
          "correct": "فك ترميز الملف كنص"
        }
      },
      {
        "title": "إنشاء خادم محلي بسيط",
        "body": "تعالج createServer كل طلب باستخدام دالة. تحدد الترويسة نوع المحتوى. اربط الخادم بـ 127.0.0.1 لاختبار المسار محليًا.",
        "code": "import { createServer } from \"node:http\";\ncreateServer((request, response) => {\n  response.setHeader(\"Content-Type\", \"application/json\");\n  response.end(JSON.stringify({ path: request.url }));\n}).listen(3000, \"127.0.0.1\");",
        "exercise": "افتح الخادم عبر المتصفح بمسارين مختلفين وقارن قيمة path."
      }
    ]
  },
  {
    "id": "django",
    "name": "Django",
    "mark": "Dj",
    "color": "#8de9b0",
    "category": "web",
    "description": "إطار Python لبناء تطبيقات الويب",
    "lessons": [
      {
        "title": "العروض والاستجابات",
        "body": "يستقبل العرض الطلب ويعيد استجابة HTTP. يمكن ربطه بمسار محدد في إعدادات عناوين التطبيق.",
        "code": "from django.http import HttpResponse\n\ndef welcome(request):\n    return HttpResponse(\"Welcome!\")",
        "quiz": {
          "question": "ما الذي يعيده العرض؟",
          "options": [
            "مصفوفة بيانات",
            "استجابة HTTP",
            "مسار الطلب"
          ],
          "correct": "استجابة HTTP"
        }
      },
      {
        "title": "ربط مسار بعرض",
        "body": "تضع urlpatterns علاقة بين مسار ودالة عرض. تسمية المسار تفيد في توليد الرابط داخل القوالب. يفترض المثال وجود welcome في views.py.",
        "code": "from django.urls import path\nfrom .views import welcome\n\nurlpatterns = [path(\"welcome/\", welcome, name=\"welcome\")]",
        "exercise": "أنشئ عرضًا ثانيًا واربطه بعنوان مختلف."
      }
    ]
  },
  {
    "id": "vue",
    "name": "Vue",
    "mark": "Vu",
    "color": "#7fe5ba",
    "category": "web",
    "description": "بناء واجهات تفاعلية",
    "lessons": [
      {
        "title": "الحالة التفاعلية",
        "body": "تُنشئ ref قيمة تفاعلية. يعرض القالب القيمة ويحدّثها عند النقر باستخدام توجيه ‎@click.",
        "code": "<script setup>\nimport { ref } from \"vue\";\nconst count = ref(0);\n</script>\n<template>\n  <button @click=\"count++\">{{ count }}</button>\n</template>",
        "quiz": {
          "question": "ما قيمة count بعد نقرتين؟",
          "options": [
            "2",
            "0",
            "1"
          ],
          "correct": "2"
        }
      },
      {
        "title": "القيم المشتقة باستخدام computed",
        "body": "تُعيد computed حساب القيمة المشتقة وفق الاعتماديات التفاعلية عند الحاجة. استخدمها للعرض بدل تغيير البيانات داخل الحساب نفسه.",
        "code": "<script setup>\nimport { ref, computed } from \"vue\";\nconst items = ref([6, 4, 8]);\nconst total = computed(() => items.value.reduce((sum, n) => sum + n, 0));\n</script>\n<template><p>{{ total }}</p></template>",
        "exercise": "أضف زرًّا يدخل قيمة جديدة في القائمة وراقب تحديث المجموع."
      }
    ]
  },
  {
    "id": "angular",
    "name": "Angular",
    "mark": "Ng",
    "color": "#faa3bb",
    "category": "web",
    "description": "إطار لتطبيقات الويب",
    "lessons": [
      {
        "title": "قوالب المكوّنات",
        "body": "يربط المكوّن قالب العرض بحالته. تضع الأقواس المزدوجة قيمة الحقل داخل نص القالب.",
        "code": "import { Component } from \"@angular/core\";\n@Component({\n  selector: \"app-welcome\",\n  template: \"<h1>{{ title }}</h1>\"\n})\nexport class Welcome {\n  title = \"Welcome\";\n}",
        "quiz": {
          "question": "ماذا يظهر داخل h1؟",
          "options": [
            "title",
            "app-welcome",
            "Welcome"
          ],
          "correct": "Welcome"
        }
      },
      {
        "title": "الأحداث في القالب",
        "body": "يربط (click) حدث النقر بتعبير أو دالة على المكوّن. بعد تحديث الحقل يعرض القالب قيمته من خلال الاستيفاء.",
        "code": "import { Component } from \"@angular/core\";\n@Component({ selector: \"app-count\", template: '<button (click)=\"count = count + 1\">{{ count }}</button>' })\nexport class Counter { count = 0; }",
        "exercise": "أضف زرًا يصفر العداد."
      }
    ]
  },
  {
    "id": "bootstrap",
    "name": "Bootstrap",
    "mark": "Bs",
    "color": "#cdaeff",
    "category": "web",
    "description": "مكوّنات وتنسيقات جاهزة للويب",
    "lessons": [
      {
        "title": "شبكة متجاوبة",
        "body": "تتكوّن شبكة Bootstrap من 12 وحدة. يحتل col-md-6 نصف الصف عند عرض md فأكبر، بينما يسمح col-12 بملء الصف على الهاتف.",
        "code": "<div class=\"row\">\n  <div class=\"col-12 col-md-6\">A</div>\n  <div class=\"col-12 col-md-6\">B</div>\n</div>",
        "quiz": {
          "question": "كم عمودًا يظهر بجوار بعضه عند عرض md؟",
          "options": [
            "اثنا عشر",
            "اثنان",
            "واحد"
          ],
          "correct": "اثنان"
        }
      },
      {
        "title": "أدوات الهوامش والمسافات",
        "body": "تكتب Bootstrap أدوات مثل p-3 للحشو وgap-2 للفجوة. استعمل d-flex لتمكين توزيع العناصر مع فجوة داخل شريط الأزرار.",
        "code": "<div class=\"d-flex flex-wrap gap-2 p-3\">\n  <button class=\"btn btn-primary\">حفظ</button>\n  <button class=\"btn btn-outline-secondary\">إلغاء</button>\n</div>",
        "exercise": "اضبط قيمة gap وشاهد اختلاف المسافة بين الزرين."
      }
    ]
  },
  {
    "id": "jquery",
    "name": "jQuery",
    "mark": "Jq",
    "color": "#83bdff",
    "category": "web",
    "description": "مكتبة للتعامل مع عناصر الصفحة",
    "lessons": [
      {
        "title": "اختيار العناصر",
        "body": "تختار دالة $ العناصر باستخدام محددات CSS. تغيّر text محتوى العنصر النصّي المطابق.",
        "code": "$(\"#status\").text(\"Saved\");",
        "quiz": {
          "question": "ما الذي يستهدفه #status؟",
          "options": [
            "عنصر معرّفه status",
            "أي فقرة",
            "جميع عناصر الصنف status"
          ],
          "correct": "عنصر معرّفه status"
        }
      },
      {
        "title": "الاشتراك في حدث",
        "body": "يُرفق on معالجًا بأحداث العنصر المحدد. استخدم prop لتعديل الخصائص المنطقية لعناصر النموذج مثل checked وdisabled.",
        "code": "$(\"#toggle\").on(\"click\", function () {\n  const isDisabled = $(\"#save\").prop(\"disabled\");\n  $(\"#save\").prop(\"disabled\", !isDisabled);\n});",
        "exercise": "أضف زرّين بالمعرّفين toggle وsave واختبر تشغيل وإيقاف زر الحفظ."
      }
    ]
  },
  {
    "id": "sass",
    "name": "Sass",
    "mark": "Sa",
    "color": "#faa9d1",
    "category": "web",
    "description": "كتابة أنماط CSS قابلة لإعادة الاستخدام",
    "lessons": [
      {
        "title": "المتغيرات",
        "body": "احفظ القيم المتكررة في متغير يبدأ اسمه بعلامة الدولار. يحوّل Sass الملف إلى CSS بعد استبدال المتغير بقيمته.",
        "code": "$spacing: 1rem;\n.panel {\n  padding: $spacing;\n  gap: $spacing;\n}",
        "quiz": {
          "question": "ما قيمة gap بعد التحويل؟",
          "options": [
            "0",
            "$spacing",
            "1rem"
          ],
          "correct": "1rem"
        }
      },
      {
        "title": "المزج وإعادة استخدام الأنماط",
        "body": "يتيح @mixin مشاركة قواعد تقبل معاملات. يولد @include القواعد داخل المحدد المطلوب. أعطِ المعامل قيمة افتراضية عندما تستخدمها كثيرًا.",
        "code": "@mixin panel($gap: 1rem) {\n  display: grid;\n  gap: $gap;\n}\n.cards { @include panel(2rem); }\n.sidebar { @include panel; }",
        "exercise": "أضف محددًا ثالثًا بقيمة فجوة مختلفة واختبر CSS الناتج."
      }
    ]
  },
  {
    "id": "xml",
    "name": "XML",
    "mark": "Xml",
    "color": "#f5a888",
    "category": "tools",
    "description": "وصف البيانات بصيغة نصية منظمة",
    "lessons": [
      {
        "title": "العنصر الجذر",
        "body": "تحتاج وثيقة XML إلى عنصر جذر واحد يحتوي بقية العناصر. أغلق الوسوم بترتيب معاكس لترتيب فتحها.",
        "code": "<library>\n  <book><title>Algebra</title></book>\n</library>",
        "quiz": {
          "question": "ما اسم العنصر الجذر؟",
          "options": [
            "title",
            "library",
            "book"
          ],
          "correct": "library"
        }
      },
      {
        "title": "السمات والرموز المحجوزة",
        "body": "ضع قيمة السمة بين علامتي اقتباس. داخل النص يُكتب & على هيئة &amp; ويُكتب < على هيئة &lt; حتى يميزه القارئ من حدود الوسوم.",
        "code": "<course id=\"web\">\n  <title>HTML &amp; CSS</title>\n  <example>2 &lt; 3</example>\n</course>",
        "exercise": "أضف عنوانًا فيه علامة & وتحقّق من إمكان قراءة الملف."
      }
    ]
  },
  {
    "id": "js_json",
    "name": "JSON",
    "mark": "{ }",
    "color": "#f3cf78",
    "category": "tools",
    "description": "تبادل البيانات بين التطبيقات",
    "lessons": [
      {
        "title": "الكائنات والمصفوفات",
        "body": "يستخدم JSON علامات اقتباس مزدوجة حول مفاتيح الكائن والنصوص. يمكن أن تحمل المصفوفة عدة قيم مرتبة.",
        "code": "{\n  \"name\": \"Nour\",\n  \"topics\": [\"HTML\", \"CSS\"],\n  \"active\": true\n}",
        "quiz": {
          "question": "ما نوع قيمة topics؟",
          "options": [
            "مصفوفة",
            "نص",
            "رقم"
          ],
          "correct": "مصفوفة"
        }
      },
      {
        "title": "تحويل الكائن والنص",
        "body": "تعيد JSON.stringify نص JSON من القيمة، وتعيد JSON.parse قيمة من النص. تحقّق من شكل الحقول بعد التحويل قبل استعمال كائن جاء من الخارج.",
        "code": "const raw = JSON.stringify({ topics: [\"HTML\", \"CSS\"] });\nconst saved = JSON.parse(raw);\nconsole.log(Array.isArray(saved.topics));",
        "exercise": "غيّر قيمة topics إلى نص واختبر نتيجة Array.isArray."
      }
    ]
  },
  {
    "id": "git",
    "name": "Git",
    "mark": "Gt",
    "color": "#ff9e8c",
    "category": "tools",
    "description": "تتبّع إصدارات الشفرة",
    "lessons": [
      {
        "title": "فحص الحالة والاختلافات",
        "body": "يعرض git status الملفات المعدّلة أو غير المتتبعة. يعرض git diff التغييرات التي لم تُضف إلى منطقة التجهيز.",
        "code": "git status --short\ngit diff",
        "quiz": {
          "question": "أي أمر يعرض تفاصيل تعديلات الأسطر؟",
          "options": [
            "git status --short",
            "git init",
            "git diff"
          ],
          "correct": "git diff"
        }
      },
      {
        "title": "التجهيز وتثبيت التغيير",
        "body": "تضيف git add نسخة الملف الحالية إلى مساحة التجهيز. اعرض الفرق المجهّز ثم ثبّت مجموعة تغييرات متماسكة برسالة تصف غرضها. جرّب الأوامر داخل مستودع التدريب.",
        "code": "git add index.html\ngit diff --staged\ngit commit -m \"Add course index\"",
        "exercise": "حرّر ملفين وجهّز واحدًا فقط ثم اعرض الفرق لمعرفة ما سيدخل في التثبيت."
      }
    ]
  },
  {
    "id": "bash",
    "name": "Bash",
    "mark": "$_",
    "color": "#94edb3",
    "category": "tools",
    "description": "أتمتة المهام في الطرفية",
    "lessons": [
      {
        "title": "المتغيرات والاقتباس",
        "body": "يُكتب الإسناد دون مسافات حول علامة المساواة. تسمح علامات الاقتباس المزدوجة بتوسيع المتغير مع حماية المسافات داخله.",
        "code": "project=\"My Notes\"\nprintf '%s\\n' \"$project\"",
        "quiz": {
          "question": "ما النص الذي يظهر؟",
          "options": [
            "project",
            "My Notes",
            "$project"
          ],
          "correct": "My Notes"
        }
      },
      {
        "title": "القراءة سطرًا بسطر",
        "body": "تقرأ read سطرًا وتعيد حالة فشل عند نهاية الملف. يحافظ IFS= على الفراغات الطرفية، وتمنع ‎-r تفسير الشرطة المائلة العكسية. جرّب المثال بملف topics.txt ينتهي بسطر جديد.",
        "code": "while IFS= read -r topic; do\n    printf 'Topic: %s\\n' \"$topic\"\ndone < topics.txt",
        "exercise": "أضف مسافات وعلامة مائلة إلى أحد الأسطر وتحقق من حفظهما."
      }
    ]
  },
  {
    "id": "dsa",
    "name": "الخوارزميات",
    "mark": "DS",
    "color": "#9bebca",
    "category": "tools",
    "description": "هياكل البيانات والخوارزميات",
    "lessons": [
      {
        "title": "البحث الثنائي",
        "body": "ابدأ بمنتصف قائمة مرتبة. قارن القيمة المطلوبة بعنصر المنتصف لتستبعد نصف مجال البحث في كل خطوة.",
        "code": "values = [2, 5, 8, 12, 18]\ntarget = 12\nmid = len(values) // 2\nprint(values[mid])",
        "quiz": {
          "question": "في أي نصف تتابع البحث عن 12؟",
          "options": [
            "النصف الأيمن",
            "النصف الأيسر",
            "عنصر المنتصف نفسه"
          ],
          "correct": "النصف الأيمن"
        }
      },
      {
        "title": "المكدّس ومطابقة الأقواس",
        "body": "يدخل آخر عنصر إلى المكدس ويخرج أولًا. عند فتح قوس خزّنه؛ وعند غلقه قارن رأس المكدس. يبقى التعبير صالحًا إذا فرغ المكدّس بعد المرور عليه.",
        "code": "def balanced(text):\n    stack = []\n    for char in text:\n        if char == \"(\":\n            stack.append(char)\n        elif char == \")\":\n            if not stack:\n                return False\n            stack.pop()\n    return not stack\n\nprint(balanced(\"a(b(c))\"))",
        "exercise": "وسّع الدالة لتتأكد من مطابقة الأقواس المربعة أيضًا."
      }
    ]
  },
  {
    "id": "accessibility",
    "name": "إمكانية الوصول",
    "mark": "Aa",
    "color": "#97eac0",
    "category": "web",
    "description": "واجهات قابلة للاستخدام بلوحة المفاتيح وقارئ الشاشة",
    "lessons": [
      {
        "title": "تسمية الحقول والأزرار",
        "body": "اربط التسمية بحقلها باستخدام for وid. اجعل نص الزر يشرح الإجراء. يتيح ذلك التشغيل بلوحة المفاتيح ويمنح التقنيات المساعدة اسمًا واضحًا لكل عنصر.",
        "code": "<label for=\"name\">اسم الطالب</label>\n<input id=\"name\" name=\"name\">\n<button type=\"button\">حفظ اسم الطالب</button>",
        "exercise": "تنقّل باستخدام Tab وتأكد من أن لكل عنصر قابل للتفاعل اسمًا مفهومًا."
      },
      {
        "title": "نقل التركيز إلى المحتوى الرئيسي",
        "body": "يسمح رابط التخطي بتجاوز عناصر التنقل المتكررة. اجعل الوجهة واضحة ومهيأة لتلقي التركيز، وأظهر الرابط بصريًا عندما يصبح مركّزًا.",
        "code": "<a class=\"skip-link\" href=\"#main\">انتقل إلى المحتوى</a>\n<nav aria-label=\"التنقل الرئيسي\">...</nav>\n<main id=\"main\" tabindex=\"-1\"><h1>الدروس</h1></main>",
        "exercise": "ضع الرابط أولًا في ترتيب الصفحة واختبره قبل الدخول إلى القائمة."
      }
    ]
  },
  {
    "id": "svg",
    "name": "SVG",
    "mark": "Sg",
    "color": "#ffad81",
    "category": "web",
    "description": "رسومات متجهية قابلة للتكبير",
    "lessons": [
      {
        "title": "رسم الأشكال وتحديد مساحة الإحداثيات",
        "body": "تُعرّف viewBox نظام الإحداثيات الداخلي. تحدد cx وcy مركز الدائرة وr نصف قطرها. يتيح title اسمًا للصورة عندما تؤدي وظيفة مفيدة.",
        "code": "<svg viewBox=\"0 0 100 50\" role=\"img\" aria-labelledby=\"drawing-title\">\n  <title id=\"drawing-title\">دائرتان متداخلتان</title>\n  <circle cx=\"38\" cy=\"25\" r=\"16\" fill=\"#67d5a8\"/>\n  <circle cx=\"60\" cy=\"25\" r=\"16\" fill=\"#698cf6\" opacity=\".7\"/>\n</svg>",
        "exercise": "حرّك الدائرة الثانية حتى تلامس الأولى دون تداخل."
      },
      {
        "title": "المسارات والخطوط",
        "body": "تبدأ M مسارًا عند نقطة، وترسم L خطًا إليها، وتغلق Z المسار باتجاه نقطة البداية. يعمل stroke على حدود الشكل بينما يلون fill داخله.",
        "code": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\">\n  <path d=\"M 10 85 L 50 15 L 90 85 Z\" fill=\"#72ecc2\" stroke=\"#202d3e\" stroke-width=\"4\"/>\n</svg>",
        "exercise": "حوّل المثلث إلى معيّن بإضافة نقطة رابعة."
      }
    ]
  },
  {
    "id": "canvas",
    "name": "Canvas",
    "mark": "Cv",
    "color": "#ecabfb",
    "category": "web",
    "description": "رسم الأشكال في المتصفح",
    "lessons": [
      {
        "title": "رسم المستطيلات",
        "body": "يقدّم سياق 2d أدوات الرسم. تحدد خصائص width وheight في عنصر canvas مساحة الإحداثيات، وتبدأ النقطة صفرًا من أعلى اليسار.",
        "code": "<canvas id=\"board\" width=\"240\" height=\"120\"></canvas>\n<script>\nconst ctx = document.querySelector(\"#board\").getContext(\"2d\");\nctx.fillStyle = \"#42b68d\";\nctx.fillRect(20, 10, 100, 60);\n</script>",
        "exercise": "أضف مستطيلًا ثانيًا بلون آخر بجانب الأول."
      },
      {
        "title": "رسم المسارات",
        "body": "تبدأ beginPath مسارًا جديدًا. تضبط moveTo نقطة القلم دون الرسم، وتضيف lineTo قطعة مستقيمة. يرسم stroke الحدود باللون الحالي.",
        "code": "const ctx = document.querySelector(\"canvas\").getContext(\"2d\");\nctx.beginPath();\nctx.moveTo(10, 70);\nctx.lineTo(75, 30);\nctx.lineTo(140, 60);\nctx.strokeStyle = \"#369d7d\";\nctx.stroke();",
        "exercise": "أضف نقطتين وغير سماكة الخط باستخدام lineWidth."
      }
    ]
  },
  {
    "id": "playwright",
    "name": "Playwright",
    "mark": "Pw",
    "color": "#8dedb8",
    "category": "tools",
    "description": "اختبار صفحات الويب داخل المتصفح",
    "lessons": [
      {
        "title": "أول اختبار للصفحة",
        "body": "ينتقل page.goto إلى الصفحة. ابحث عن العناصر حسب الدور والاسم، ثم تحقق من النتيجة التي يراها الزائر. عدّل الرابط ليطابق موقعك التجريبي المحلي.",
        "code": "import { test, expect } from \"@playwright/test\";\ntest(\"يفتح الدليل\", async ({ page }) => {\n  await page.goto(\"http://127.0.0.1:3000/\");\n  await expect(page.getByRole(\"heading\", { name: \"الدروس\" })).toBeVisible();\n});",
        "exercise": "عدّل نص العنوان مؤقتًا وتحقق من أن الاختبار يفشل بسبب التوقع المناسب."
      },
      {
        "title": "اختبار تعبئة حقل",
        "body": "تضبط fill قيمة الحقل وتطلق الحدث المناسب. بعد الضغط على الزر، تحقّق من ظهور رسالة يفهمها المستخدم. يفترض المثال إعداد baseURL في المشروع.",
        "code": "import { test, expect } from \"@playwright/test\";\ntest(\"يضيف مهمة\", async ({ page }) => {\n  await page.goto(\"/\");\n  await page.getByLabel(\"المهمة\").fill(\"قراءة فصل\");\n  await page.getByRole(\"button\", { name: \"إضافة\" }).click();\n  await expect(page.getByText(\"قراءة فصل\", { exact: true })).toBeVisible();\n});",
        "exercise": "أضف اختبارًا يثبت أن الضغط على الزر بحقل فارغ لا يضيف صفًا."
      }
    ]
  },
  {
    "id": "data-science",
    "name": "علم البيانات",
    "mark": "DS",
    "color": "#78b9ff",
    "category": "data",
    "description": "قراءة البيانات وتفسير المقاييس والنتائج",
    "lessons": [
      {
        "title": "المتوسط والوسيط",
        "body": "يتأثر المتوسط بالقيم الكبيرة المعزولة. يقع الوسيط في منتصف القيم بعد ترتيبها، لذلك قد يصف مركز مجموعة غير متوازنة بصورة أوضح.",
        "code": "from statistics import mean, median\nprices = [12, 14, 14, 18, 120]\nprint(\"mean:\", mean(prices))\nprint(\"median:\", median(prices))",
        "exercise": "استبدل 120 بـ18 وقارن مقدار تغير المتوسط والوسيط."
      },
      {
        "title": "القيم الناقصة والتحقق من الأعداد",
        "body": "احسب عدد القيم المفقودة قبل إسقاطها. اختيار طريقة التعامل معها يعتمد على سبب الغياب. عند حساب متوسط، اعرض أيضًا عدد القياسات التي اعتمدت عليها.",
        "code": "measurements = [5.1, None, 5.0, 4.9, None]\nknown = [x for x in measurements if x is not None]\nprint(\"total:\", len(measurements), \"known:\", len(known))\nif known:\n    print(\"mean:\", sum(known) / len(known))",
        "exercise": "أضف دفعة لا تحتوي قياسات وتأكد من أن الشفرة تتجنب القسمة على صفر."
      }
    ]
  },
  {
    "id": "excel",
    "name": "Excel",
    "mark": "Ex",
    "color": "#83e1a5",
    "category": "data",
    "description": "تنظيم الجداول والصيغ والتحليل",
    "lessons": [
      {
        "title": "المراجع النسبية والثابتة",
        "body": "يتغير المرجع النسبي عند نسخ الصيغة إلى صف جديد. تثبّت $ العمود أو الصف. في المثال تتغيّر خانة المبلغ بينما يبقى سعر التحويل في E1 ثابتًا.",
        "code": "=A2*$E$1",
        "exercise": "ضع معامل تحويل في E1 واملأ صفين بالقيم ثم انسخ الصيغة للأسفل."
      },
      {
        "title": "الجمع وفق شرط",
        "body": "تجمع SUMIF الأرقام المرتبطة بصفوف تحقق شرطًا. في المثال تحتوي A على أسماء الأقسام، وB على القيم، وD2 على القسم المطلوب. قد تستخدم إعداداتك فاصلة منقوطة بين الوسائط.",
        "code": "=SUMIF(A2:A20,D2,B2:B20)",
        "exercise": "غيّر اسم القسم في D2 وتحقق من أن النتيجة تتوافق مع الصفوف المطلوبة."
      }
    ]
  },
  {
    "id": "programming",
    "name": "مقدمة إلى البرمجة",
    "mark": "{ }",
    "color": "#e5abff",
    "category": "tools",
    "description": "المتغيرات والشروط وتقسيم المسائل",
    "lessons": [
      {
        "title": "المتغيرات وترتيب التنفيذ",
        "body": "يمثّل المتغير اسمًا نستخدمه للرجوع إلى قيمة. ينفّذ البرنامج التعليمات بالتسلسل عادة؛ تُقرأ القيمة الحالية عند حساب تعبير ثم تُخزّن نتيجته عند الإسناد.",
        "code": "points = 5\nbonus = 3\npoints = points + bonus\nprint(points)",
        "exercise": "بدّل ترتيب سطرَي الإسناد وانظر كيف يؤثر في البرنامج."
      },
      {
        "title": "تقسيم المسألة إلى دوال",
        "body": "صِف مُدخل كل جزء وناتجه. في المثال تفصل الدالة الحساب عن الطباعة، فتستطيع اختبار القيمة دون الاعتماد على ما يظهر في الشاشة.",
        "code": "def rectangle_area(width, height):\n    return width * height\n\nassert rectangle_area(3, 4) == 12\nprint(rectangle_area(6, 2))",
        "exercise": "اكتب دالة لمحيط المستطيل وتحقق منها بمثالين."
      }
    ]
  },
  {
    "id": "http",
    "name": "HTTP",
    "mark": "Http",
    "color": "#93c2ff",
    "category": "web",
    "description": "الطلبات والاستجابات في تطبيقات الويب",
    "lessons": [
      {
        "title": "طرق الطلب ورموز الاستجابة",
        "body": "يطلب GET قراءة مورد. يمكن للخادم إرجاع 200 عند توفره، أو 404 عندما لا يجده. تصف Content-Type تمثيل جسم الاستجابة.",
        "code": "GET /catalog.json HTTP/1.1\nHost: example.test\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"courses\": []}",
        "exercise": "اكتب تصورًا لاستجابة 404 لمورد قصير غير موجود."
      },
      {
        "title": "معاملات الاستعلام والترميز",
        "body": "تأتي المعاملات بعد علامة الاستفهام في الرابط. يرمّز URLSearchParams المسافات والحروف التي تحتاج تمثيلًا آمنًا، ويمكن قراءة المعامل بالاسم عند استقبال الرابط.",
        "code": "const query = new URLSearchParams({ topic: \"قواعد بيانات\", page: \"2\" });\nconst url = new URL(\"/search?\" + query, \"https://example.test\");\nconsole.log(url.href, url.searchParams.get(\"topic\"));",
        "exercise": "أضف معاملًا له قيمتان باستخدام append ثم اقرأهما جميعًا بـ getAll."
      }
    ]
  },
  {
    "id": "ruby",
    "name": "Ruby",
    "mark": "Rb",
    "color": "#ff9a9a",
    "category": "languages",
    "description": "لغة برمجة عامة لكتابة نصوص وتطبيقات ويب",
    "lessons": [
      {
        "title": "المصفوفات والتحويل",
        "body": "يختار select العناصر التي تحقق شرط الكتلة وتحوّل map كل عنصر مختار. تشير المتغيرات بين الشرطتين العموديتين إلى العنصر الحالي.",
        "code": "hours = [1, 3, 4, 2]\nminutes = hours.select { |h| h >= 3 }.map { |h| h * 60 }\np minutes",
        "exercise": "عدّل الشرط لاختيار أوقات الدراسة الأقصر."
      },
      {
        "title": "القواميس والقيم الافتراضية",
        "body": "تربط Hash المفاتيح بالقيم. يضبط Hash.new(0) القيمة المرجعة للمفتاح الغائب؛ ويكتب الإسناد اللاحق العدد الجديد داخل القاموس.",
        "code": "topics = [\"web\", \"data\", \"web\"]\ncounts = Hash.new(0)\ntopics.each { |topic| counts[topic] += 1 }\np counts",
        "exercise": "رتّب الناتج تنازليًا حسب تكرار كل قيمة."
      }
    ]
  },
  {
    "id": "lua",
    "name": "Lua",
    "mark": "Lu",
    "color": "#a4b5ff",
    "category": "languages",
    "description": "لغة خفيفة للبرامج النصية وتضمينها في التطبيقات",
    "lessons": [
      {
        "title": "الجداول والتكرار",
        "body": "تستخدم Lua الجداول لقوائم القيم والقواميس. يبدأ فهرس القائمة من 1 في هذا المثال. تمر ipairs على العناصر المتتابعة إلى أن تصل إلى موضع فارغ.",
        "code": "local scores = {8, 10, 15}\nfor index, score in ipairs(scores) do\n  print(index, score)\nend",
        "exercise": "أضف علامة رابعة واطبع فقط العناصر التي تساوي 10 أو تتجاوزها."
      },
      {
        "title": "الدوال والقيم المتعددة",
        "body": "يمكن لدالة Lua إرجاع أكثر من قيمة. في المثال يستقبل المتغيّران نتيجة القسمة الصحيحة والباقي، ويبدأ الإسناد من نتيجة الدالة الأولى.",
        "code": "local function splitMinutes(total)\n  return math.floor(total / 60), total % 60\nend\nlocal hours, minutes = splitMinutes(135)\nprint(hours, minutes)",
        "exercise": "اختبر 59 و60 و120 دقيقة ولاحظ الباقي."
      }
    ]
  }
];
