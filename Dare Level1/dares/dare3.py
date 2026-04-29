def find_max(arr):
    if not arr:
        raise IndexError("Empty array")

    max_val = arr[0]
    for x in arr:
        if x > max_val:
            max_val = x
    return max_val


def find_min(arr):
    if not arr:
        raise IndexError("Empty array")

    min_val = arr[0]
    for x in arr:
        if x < min_val:
            min_val = x
    return min_val


def run():
    user_input = input("Enter numbers separated by commas: ")
    arr = [float(x.strip()) for x in user_input.split(",")]

    choice = input("Type 'max' or 'min': ").lower()

    if choice == "max":
        print("Max value:", find_max(arr))
    elif choice == "min":
        print("Min value:", find_min(arr))
    else:
        print("Invalid option")
