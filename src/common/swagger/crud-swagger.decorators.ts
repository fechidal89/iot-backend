import { applyDecorators, Type } from '@nestjs/common';
import { ApiResponse, ApiOperation, ApiProperty } from '@nestjs/swagger';

class ErrorResponseDto {
    @ApiProperty({
    oneOf: [
      { type: 'string' },
      { type: 'array', items: { type: 'string' } }
    ],
    description: "Error message(s)"
  })
  message: string | string[];

  @ApiProperty({ type: String, description: "Error type" })
  error: string;

  @ApiProperty({ type: Number, description: "Status code" })
  statusCode: number;
}

const badRequestExample = {
    statusCode: 400,
    error: "Bad Request",
    message: [
        "field1 must be a valid value",
        "field2 must not be empty"
    ]
};

const unauthorizedExample = {
    statusCode: 401,
    error: "Unauthorized",
    message: "Invalid API Key"
};

const notFoundExample = {
    statusCode: 404,
    error: "Not Found",
    message: "Resource not found"
};

export function ApiCreateResponse(model: Type<unknown>) {
  return applyDecorators(
    ApiOperation({ summary: `Create a new ${model.name.toLowerCase()}` }),
    ApiResponse({ status: 201, description: `${model.name} created`, type: model }),
    ApiResponse({status: 401, description: 'Unauthorized', type: ErrorResponseDto, example: unauthorizedExample}),
    ApiResponse({ status: 400, description: 'Bad Request', type: ErrorResponseDto, example: badRequestExample }),
  );
}

export function ApiFindAllResponse(model: Type<unknown>) {
  return applyDecorators(
    ApiOperation({ summary: `Get all ${model.name.toLowerCase()}s` }),
    ApiResponse({ status: 200, description: `List of ${model.name.toLowerCase()}s`, type: [model] }),
    ApiResponse({status: 401, description: 'Unauthorized', type: ErrorResponseDto, example: unauthorizedExample}),
  );
}

export function ApiFindAllBookingPaginatedResponse() {
    return applyDecorators(
        ApiOperation({ summary: 'Get all bookings (paginated)' }),
        ApiResponse({status: 401, description: 'Unauthorized', type: ErrorResponseDto, example: unauthorizedExample}),
        ApiResponse({
            status: 200,
            description: 'Paginated list of bookings',
            schema: {
            properties: {
                items: { type: 'array', items: { $ref: '#/components/schemas/Booking' } },
                meta: {
                type: 'object',
                properties: {
                    totalItems: { type: 'number', example: 100 },
                    itemCount: { type: 'number', example: 10 },
                    itemsPerPage: { type: 'number', example: 10 },
                    totalPages: { type: 'number', example: 10 },
                    currentPage: { type: 'number', example: 1 },
                },
                },
                links: {
                type: 'object',
                properties: {
                    first: { type: 'string', example: '/bookings?page=1&limit=10' },
                    previous: { type: 'string', example: '/bookings?page=1&limit=10' },
                    next: { type: 'string', example: '/bookings?page=2&limit=10' },
                    last: { type: 'string', example: '/bookings?page=10&limit=10' },
                },
                },
            },
            },
        })
    );
}

export function ApiFindOneResponse(model: Type<unknown>) {
  return applyDecorators(
    ApiOperation({ summary: `Get a ${model.name.toLowerCase()} by id` }),
    ApiResponse({ status: 200, description: `${model.name} found`, type: model }),
    ApiResponse({status: 401, description: 'Unauthorized', type: ErrorResponseDto, example: unauthorizedExample}),
    ApiResponse({ status: 404, description: `${model.name} not found`, type: ErrorResponseDto, example: notFoundExample }),
  );
}

export function ApiUpdateResponse(model: Type<unknown>) {
  return applyDecorators(
    ApiOperation({ summary: `Update a ${model.name.toLowerCase()} by id` }),
    ApiResponse({ status: 200, description: `${model.name} updated`, type: model }),
    ApiResponse({status: 401, description: 'Unauthorized', type: ErrorResponseDto, example: unauthorizedExample}),
    ApiResponse({ status: 404, description: `${model.name} not found`, type: ErrorResponseDto, example: notFoundExample }),
  );
}

export function ApiDeleteResponse(model: Type<unknown>) {
  return applyDecorators(
    ApiOperation({ summary: `Delete a ${model.name.toLowerCase()} by id` }),
    ApiResponse({ status: 200, description: `${model.name} deleted` }),
    ApiResponse({status: 401, description: 'Unauthorized', type: ErrorResponseDto, example: unauthorizedExample}),
    ApiResponse({ status: 404, description: `${model.name} not found`, type: ErrorResponseDto, example: notFoundExample }),
  );
}
