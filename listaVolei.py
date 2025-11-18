import time
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from webdriver_manager.chrome import ChromeDriverManager

GROUP_NAME = "Your Group Name Here"

def wait_for_unlock(driver):
    while True:
        try:
            # If message box is active
            msg_box = driver.find_element(By.XPATH, "//div[@contenteditable='true'][@data-tab='10']")
            if msg_box.is_enabled():
                print("Group unlocked!")
                return
        except:
            pass

        print("Group still locked... checking again in 5s")
        time.sleep(5)

def get_last_message(driver):
    messages = driver.find_elements(By.XPATH, "//div[contains(@class,'message-in')]//span[@dir='ltr']")
    if messages:
        return messages[-1].text
    return None

def send_message(driver, text):
    msg_box = driver.find_element(By.XPATH, "//div[@contenteditable='true'][@data-tab='10']")
    msg_box.click()
    msg_box.send_keys(text + Keys.ENTER)

driver = webdriver.Chrome(ChromeDriverManager().install())
driver.get("https://web.whatsapp.com")

input("Scan the QR code and press ENTER here...")

# open the group
search_box = driver.find_element(By.XPATH, "//div[@contenteditable='true'][@data-tab='3']")
search_box.click()
search_box.send_keys(GROUP_NAME)
time.sleep(2)
driver.find_element(By.XPATH, f"//span[@title='{GROUP_NAME}']").click()

print("Monitoring lock status...")
wait_for_unlock(driver)

last_msg = get_last_message(driver)
print("Last message:", last_msg)

response_text = f"Auto-reply based on: {last_msg}"
send_message(driver, response_text)
print("Message sent.")
