// Abstraction: Abstract class
abstract class Animal {
    private String name; // Encapsulation: private variable

    public Animal(String name) {
        this.name = name;
    }

    // Getter (Encapsulation)
    public String getName() {
        return name;
    }

    // Abstract method (must be implemented by subclasses)
    public abstract void makeSound();
}

// Inheritance: Dog inherits Animal
class Dog extends Animal {
    public Dog(String name) {
        super(name);
    }

    // Polymorphism: Overriding makeSound()
    @Override
    public void makeSound() {
        System.out.println(getName() + " says: Woof Woof!");
    }
}

// Inheritance: Cat inherits Animal
class Cat extends Animal {
    public Cat(String name) {
        super(name);
    }

    // Polymorphism: Overriding makeSound()
    @Override
    public void makeSound() {
        System.out.println(getName() + " says: Meow Meow!");
    }
}

class Lion extends Animal{
public Lion (String name){
	super(name);	
	}
	
	@Override
	public void makeSound()
	{
	System.out.println(getName() + "Says : ROARING .....!!");
	}
}

// Main class
public class OOPExample {
    public static void main(String[] args) {
        // Polymorphism: Parent reference, child objects
        Animal myDog = new Dog("Tommy");
        Animal myCat = new Cat("Kitty");
	Animal myLion = new Lion("Bahubali");

        myDog.makeSound();  // Runtime polymorphism → Dog version executes
        myCat.makeSound();  // Runtime polymorphism → Cat version executes
	myLion.makeSound();
    }
}
