import json, os

FILE = "expenses.json"

def load():
    if os.path.exists(FILE):
        with open(FILE) as f:
            return json.load(f)
    return []

def save(data):
    with open(FILE, "w") as f:
        json.dump(data, f, indent=2)

def show():
    data = load()
    days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]
    total = sum(x["amount"] for x in data)
    print(f"\n💰 SMART MONEY TRACKER - Total: KES {total}")
    print("📅 Weekly Timetable:")
    for d in days:
        s = sum(x["amount"] for x in data if x.get("day")==d)
        print(f"  {d}: KES {s}")
    print("\nAll Expenses:")
    for x in data:
        print(f"  {x.get('day')} - {x['name']} - KES {x['amount']} [{x.get('category','Other')}]")

while True:
    print("\n1. Add Expense  2. Show  3. Clear All  4. Exit")
    choice = input("Choose: ")
    if choice == "1":
        name = input("What did you buy? ")
        amount = int(input("How much? "))
        category = input("Category (Food/Beauty/Other): ")
        day = input("Day (Monday-Friday): ")
        data = load()
        data.append({"name":name,"amount":amount,"category":category,"day":day})
        save(data)
        print("✅ Saved! Data will NOT be lost - it's in expenses.json")
    elif choice == "2":
        show()
    elif choice == "3":
        save([])
        print("Cleared!")
    elif choice == "4":
        break

