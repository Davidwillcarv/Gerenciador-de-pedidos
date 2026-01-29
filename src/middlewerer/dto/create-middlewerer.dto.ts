export class CreateMiddlewererDto {
    method: string;
    route: string;
    path: string;
    statusCode: number;
    duration: string;
    body?: any;
}
