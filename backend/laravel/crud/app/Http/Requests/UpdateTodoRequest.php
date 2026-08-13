<?php


namespace App\Http\Requests;


use Illuminate\Foundation\Http\FormRequest;


class UpdateTodoRequest extends FormRequest
{
public function authorize()
{
return true;
}


public function rules()
{
return [
'title' => 'sometimes|required|string|max:255',
'description' => 'nullable|string',
'completed' => 'sometimes|boolean',
];
}
}