import openpyxl
import io
import base64
import json
import urllib.request
import time

def create_excel_bytes(data_dict, sheet_name="Sheet1"):
    wb = openpyxl.Workbook()
    ws = wb.active
    ws.title = sheet_name
    
    for coord, val in data_dict.items():
        ws[coord] = val
        
    out = io.BytesIO()
    wb.save(out)
    return out.getvalue()

def test_excel_audit():
    print("Generating Test Excel Files...")
    
    # Source (Truth)
    source_data = {
        "A1": "Revenue", "B1": 1000,
        "A2": "Cost",    "B2": 500,
        "A3": "Profit",  "B3": 500,
        "A4": "Date",    "B4": "2023-01-01"
    }
    source_bytes = create_excel_bytes(source_data)
    
    # User (Input) - with discrepancies
    user_data = {
        "A1": "Revenue", "B1": 1000,        # Match
        "A2": "Cost",    "B2": 550,         # Mismatch (10% diff -> Critical)
        "A3": "Profit",  "B3": 490,         # Mismatch (2% diff -> Warning)
        "A4": "Date",    "B4": "2023-01-02" # Mismatch (String/Date)
    }
    user_bytes = create_excel_bytes(user_data)
    
    user_b64 = base64.b64encode(user_bytes).decode('utf-8')
    source_b64 = base64.b64encode(source_bytes).decode('utf-8')
    
    print("Sending API Request...")
    
    req_data = {
        "user_file_url": "user.xlsx",
        "source_file_url": "source.xlsx",
        "user_file_content": user_b64,
        "source_file_content": source_b64,
        "instructions": "Audit this"
    }
    
    req = urllib.request.Request(
        "http://localhost:8000/audits",
        data=json.dumps(req_data).encode('utf-8'),
        headers={'Content-Type': 'application/json'}
    )
    
    try:
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode('utf-8'))
            audit_id = data["audit_id"]
            print(f"Audit Status: {audit_id}")
            
            # Poll
            for i in range(10):
                time.sleep(1)
                with urllib.request.urlopen(f"http://localhost:8000/audits/{audit_id}/status") as status_resp:
                    status_data = json.loads(status_resp.read().decode('utf-8'))
                    print(f"Polling Status: {status_data['status']}")
                    
                    if status_data['status'] == 'completed':
                        break
            
            # Get Issues
            with urllib.request.urlopen(f"http://localhost:8000/audits/{audit_id}/issues") as issues_resp:
                issues_data = json.loads(issues_resp.read().decode('utf-8'))
                print("\n--- AUDIT RESULTS ---")
                print(json.dumps(issues_data, indent=2))
                
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_excel_audit()
