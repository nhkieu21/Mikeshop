from typing import Any, Text, Dict, List
from rasa_sdk import Action, Tracker
from rasa_sdk.executor import CollectingDispatcher
from rasa_sdk.events import SlotSet
import datetime
import pymongo
from pymongo import MongoClient
from bson.objectid import ObjectId 

class ActionShowProductByCategoryAndPrice(Action):
    def name(self) -> Text:
        return "action_show_product_by_price"

    def run(self, dispatcher: CollectingDispatcher,
            tracker: Tracker,
            domain: Dict[Text, Any]) -> List[Dict[Text, Any]]:

        category = tracker.get_slot("category")
        price_str = tracker.get_slot("price")

        try:
            price = int(price_str)
        except (ValueError, TypeError):
            dispatcher.utter_message(text="Xin lỗi, giá trị bạn nhập không hợp lệ. Vui lòng thử lại với một số.")
            return []

        if category is None:
            dispatcher.utter_message(text="Bạn muốn mua loại sản phẩm gì?")
            return []
        if price is None:
            dispatcher.utter_message(text="Bạn muốn mua trong khoảng giá bao nhiêu?")
            return []

        # Kết nối MongoDB
        try:
            client = MongoClient("mongodb://localhost:27017/")
            client.server_info()  
            db = client["mikeshop"]
            products_col = db["products"]
            print("Kết nối MongoDB thành công!")
        except Exception as e:
            print("Lỗi kết nối MongoDB:", e)
            dispatcher.utter_message(text="Không thể kết nối đến MongoDB.")
            return []


        filtered = list(products_col.find({
            "name": { "$regex": category, "$options": "i" }  
        }))

        if not filtered:
            dispatcher.utter_message(text="Xin lỗi, tôi không tìm thấy sản phẩm phù hợp.")
            return []
        
        filtered_within_range = [p for p in filtered if abs(p["price"] - price) <= 25000]

        if not filtered_within_range:
            dispatcher.utter_message(text="Xin lỗi, tôi không tìm thấy sản phẩm phù hợp trong khoảng giá bạn yêu cầu.")
            return []

        sorted_products = sorted(filtered_within_range, key=lambda p: abs(p["price"] - price))

        top_products = sorted_products[:3]

        dispatcher.utter_message(text="Bạn có thể tham khảo một số sản phẩm sau:")
        
        for product in top_products:
            product_id = str(product.get("_id", ""))
            url = f"http://localhost:3000/products/{product_id}"
            name = product.get("name")
            price_str = f"{product.get('price')}đ"
            
            dispatcher.utter_message(text=f"{name} \nGiá: {price_str}\n{url}")
            
    
        return []
    


class ActionShowOrderCodes(Action):
    def name(self):
        return "action_show_order_codes"

    def run(self, dispatcher, tracker, domain):
        # user_id = tracker.sender_id  
        # print(f"User ID received: {user_id}")
        
        user_id = "6801ffea88f3c8abaf2a93b5"
        current_time = datetime.datetime.now()
        one_month_ago = current_time - datetime.timedelta(days=30)

        
        client = MongoClient("mongodb://localhost:27017/")
        client.server_info()  
        db = client["mikeshop"]
        orders_col = db["orders"]
        
        for order in orders_col.find():
            print(order)

        orders = list(orders_col.find({
            "user": ObjectId(user_id),
            "createdAt": {"$gte": one_month_ago}
        }))

        if not orders:
            dispatcher.utter_message("Bạn không có đơn hàng nào trong tháng vừa rồi.")
            return []

        links = []
        order_codes = []
        for order in orders:
            order_id = str(order["_id"])
            url = f"http://localhost:3000/order/{order_id}"
            links.append(f"🔗 [Đơn hàng {order_id[:6]}...]({url})")
            order_codes.append(order_id)

        message = "Dưới đây là các đơn hàng trong tháng qua:\n" + "\n".join(links)

        dispatcher.utter_message(text=message)
        return [SlotSet("order_codes", order_codes)]

