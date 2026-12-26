import { BaseIocContainer } from "./base/base-ioc.g";

class IocContainer extends BaseIocContainer {
}

export const iocContainer = new IocContainer();

export function lazyInject<T>(name: symbol) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- a property decorator is called with whatever class it is used in
    return function actualDecorator(target: any, propertyKey: string | symbol): void {
        Object.defineProperty(target, propertyKey, {
            get(): T {
                return iocContainer.resolve(name) as T;
            },
            enumerable: true,
            configurable: true,
        });
    }
}

export function resolve<T>(name: symbol) {
    return iocContainer.resolve(name) as T;
}

